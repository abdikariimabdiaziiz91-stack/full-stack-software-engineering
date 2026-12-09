# Core Design Document

## 1. User Stories
1. **Browse Communities:** As a user, I want to view a list of communities so I can discover groups to join.
2. **Search Communities:** As a user, I want to search communities by name so I can quickly find relevant groups.
3. **View Community Details:** As a user, I want to view details of a specific community by ID so I can read its description and type before joining.
4. **Create Community:** As a member or admin, I want to create a new community with a name, description, and type so I can start a new space.
5. **Manage Membership:** As a user, I want to join or leave a community so I can participate in discussions.
6. **Moderate Content/Members:** As a community admin or platform admin, I want to manage community settings and members so the space stays safe and organized.

## 2. Roles
### Platform Level
- **User:** Can register, update profile, browse public communities, and join/leave communities.
- **Platform Admin:** Full oversight across the platform; can manage users, moderate communities, and enforce platform rules.

### Community Level
- **Member:** Can view community content, post/participate according to community rules, and leave the community.
- **Community Admin (Moderator/Owner):** Can update community details, manage members/roles, and moderate community activity.

## 3. Entities
1. **User:** `id`, `name`, `email`, `passwordHash`, `platformRole`, `createdAt`
2. **Community:** `id`, `name`, `description`, `type`, `createdAt`
3. **Membership:** `id`, `userId`, `communityId`, `role`, `joinedAt`
4. **Post:** `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`
5. **Comment:** `id`, `postId`, `authorId`, `body`, `createdAt`

## 4. API
| Method | Endpoint | Query / Params | Body | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | `?search=<string>` (optional) | None | `200 OK` — Array of `Community` |
| `GET` | `/api/communities/:id` | `:id` (community ID) | None | `200 OK` — `Community` or `404 Not Found` |
| `POST` | `/api/communities` | None | `{ name, description, type }` | `201 Created` — Created `Community` |
