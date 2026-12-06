INSERT INTO public.benefits (
  id,
  icon,
  title,
  description
)
SELECT
  (ROW_NUMBER() OVER ())::int8 AS id,
  item->>'icon',
  item->>'title',
  item->>'description'
FROM jsonb_array_elements($json$
[
  {
    "id": "048online-material",
    "icon": "globe-check",
    "title": "Online Material",
    "description": "Access a vast library of high-quality learning materials, including videos, articles, and interactive content."
  },
  {
    "id": "254qualified-instructors",
    "icon": "graduation-cap",
    "title": "Qualified Instructors",
    "description": "Learn from experienced professionals and industry experts who provide practical insights and guidance."
  },
  {
    "id": "692flexible-learning",
    "icon": "laptop-check",
    "title": "Flexible Learning",
    "description": "Study at your own pace, anytime and anywhere, with lifetime access to all enrolled courses."
  },
  {
    "id": "022community-support",
    "icon": "users-round",
    "title": "Community Support",
    "description": "Connect with fellow learners, ask questions, and collaborate within an active and supportive community."
  },
  {
    "id": "818completion-certificates",
    "icon": "award",
    "title": "Completion Certificates",
    "description": "Earn shareable certificates upon completing courses to showcase your skills and career milestones."
  },
  {
    "id": "380hands-on-projects",
    "icon": "folder-git-2",
    "title": "Hands-On Projects",
    "description": "Apply what you learn through real-world projects and exercises that build a strong portfolio."
  }
]
$json$::jsonb) AS item;