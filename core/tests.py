from django.test import TestCase
from core.models import Organization, Project

class ProjectTestCase(TestCase):
    def setUp(self):
        # Create dummy data for testing
        self.org = Organization.objects.create(
            name="Test Org", 
            slug="test-org", 
            contact_email="test@test.com"
        )

    def test_project_creation(self):
        """Test that a project is correctly linked to an organization"""
        project = Project.objects.create(
            name="Alpha Project",
            organization=self.org,
            status="ACTIVE"
        )
        
        # assertions (The "Test")
        self.assertEqual(project.name, "Alpha Project")
        self.assertEqual(project.organization.slug, "test-org")
        self.assertEqual(Project.objects.count(), 1)
        print("\n✅ Project Creation Test Passed!")

    def test_project_default_status(self):
        """Test that status defaults to ACTIVE"""
        project = Project.objects.create(
            name="Beta Project",
            organization=self.org
        )
        self.assertEqual(project.status, "ACTIVE")
        print("✅ Default Status Test Passed!")