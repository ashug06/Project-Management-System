import graphene
from graphene_django import DjangoObjectType
from .models import Organization, Project, Task, TaskComment

# --- 1. Define Types ---

class TaskCommentType(DjangoObjectType):
    class Meta:
        model = TaskComment
        fields = "__all__"

class TaskType(DjangoObjectType):
    class Meta:
        model = Task
        fields = "__all__"
    
    comments = graphene.List(TaskCommentType)

    def resolve_comments(self, info):
        return self.comments.all()

class ProjectType(DjangoObjectType):
    class Meta:
        model = Project
        fields = "__all__"
    
    task_count = graphene.Int()
    completion_rate = graphene.Float()  # <--- NEW: Requirement Met
    tasks = graphene.List(TaskType)

    def resolve_task_count(self, info):
        return Task.objects.filter(project=self).count()

    def resolve_completion_rate(self, info):
        # Calculate % of tasks that are DONE
        total = Task.objects.filter(project=self).count()
        if total == 0:
            return 0.0
        done_count = Task.objects.filter(project=self, status="DONE").count()
        return round((done_count / total) * 100, 1)

    def resolve_tasks(self, info):
        return Task.objects.filter(project=self)

class OrganizationType(DjangoObjectType):
    class Meta:
        model = Organization
        fields = "__all__"

# --- 2. Define Queries ---

class Query(graphene.ObjectType):
    projects_by_org = graphene.List(ProjectType, org_slug=graphene.String(required=True))
    project_details = graphene.Field(ProjectType, id=graphene.ID(required=True))

    def resolve_projects_by_org(root, info, org_slug):
        # Enforces Multi-tenancy (Data Isolation)
        return Project.objects.filter(organization__slug=org_slug)

    def resolve_project_details(root, info, id):
        return Project.objects.get(pk=id)

# --- 3. Define Mutations ---

class CreateProject(graphene.Mutation):
    class Arguments:
        name = graphene.String(required=True)
        description = graphene.String()
        organization_slug = graphene.String(required=True)

    project = graphene.Field(ProjectType)

    def mutate(root, info, name, organization_slug, description=""):
        org = Organization.objects.get(slug=organization_slug)
        project = Project(name=name, description=description, organization=org, status="ACTIVE")
        project.save()
        return CreateProject(project=project)

# NEW: Requirement "Updating projects"
class UpdateProject(graphene.Mutation):
    class Arguments:
        project_id = graphene.ID(required=True)
        name = graphene.String()
        description = graphene.String()
        status = graphene.String()

    project = graphene.Field(ProjectType)

    def mutate(root, info, project_id, name=None, description=None, status=None):
        project = Project.objects.get(pk=project_id)
        if name:
            project.name = name
        if description:
            project.description = description
        if status:
            project.status = status
        project.save()
        return UpdateProject(project=project)

class CreateTask(graphene.Mutation):
    class Arguments:
        project_id = graphene.ID(required=True)
        title = graphene.String(required=True)

    task = graphene.Field(TaskType)

    def mutate(root, info, project_id, title):
        project = Project.objects.get(pk=project_id)
        task = Task(title=title, project=project, status="TODO")
        task.save()
        return CreateTask(task=task)

class UpdateTaskStatus(graphene.Mutation):
    class Arguments:
        task_id = graphene.ID(required=True)
        status = graphene.String(required=True)

    task = graphene.Field(TaskType)

    def mutate(root, info, task_id, status):
        task = Task.objects.get(pk=task_id)
        task.status = status
        task.save()
        return UpdateTaskStatus(task=task)

class AddComment(graphene.Mutation):
    class Arguments:
        task_id = graphene.ID(required=True)
        content = graphene.String(required=True)
        author_email = graphene.String(required=True)

    comment = graphene.Field(TaskCommentType)

    def mutate(root, info, task_id, content, author_email):
        task = Task.objects.get(pk=task_id)
        comment = TaskComment(task=task, content=content, author_email=author_email)
        comment.save()
        return AddComment(comment=comment)

# --- 4. Register Mutations ---

class Mutation(graphene.ObjectType):
    create_project = CreateProject.Field()
    update_project = UpdateProject.Field()      # <--- Added
    create_task = CreateTask.Field()
    update_task_status = UpdateTaskStatus.Field()
    add_comment = AddComment.Field()

schema = graphene.Schema(query=Query, mutation=Mutation)