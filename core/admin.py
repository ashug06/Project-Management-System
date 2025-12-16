from django.contrib import admin
from .models import Organization, Project, Task, TaskComment

@admin.register(Organization)
class OrganizationAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'contact_email', 'created_at')
    prepopulated_fields = {'slug': ('name',)} # This makes the slug auto-fill when you type the name!

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'organization', 'status', 'due_date')
    list_filter = ('status', 'organization')

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'project', 'status', 'assignee_email')
    list_filter = ('status', 'project')

@admin.register(TaskComment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ('task', 'author_email', 'created_at')