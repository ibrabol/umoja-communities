# Umoja Community - Design

## 1. User Stories
1. As a Member, I want to see all communities so I can join one.
2. As a Member, I want to search communities by name so I can find my group fast.
3. As a Member, I want to view one community by id so I can see its details.
4. As an Admin, I want to create a new community so members can join it.
5. As an Admin, I want to update a community so information stays correct.
6. As an Admin, I want to delete a community that is no longer active.
7. As a Member, I want to join a community and see its members.

## 2. Roles
### Admin
- Create, update, delete communities
- Manage members
- Full access

### Member
- View and search communities
- Join communities
- View own profile

## 3. Entities

### User
- id: string
- name: string
- email: string
- password: string
- role: 'admin' | 'member'
- createdAt: Date

### Community
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### Membership
- id: string
- userId: string
- communityId: string
- joinedAt: Date

### Post
- id: string
- title: string
- content: string
- authorId: string
- communityId: string
- createdAt: Date

### Event
- id: string
- title: string
- description: string
- date: Date
- communityId: string
- createdAt: Date

## 4. API

| Method | Endpoint | Description | Role |
| --- | --- | --- | --- |
| GET | /api/communities | Get all, ?search=name | Member, Admin |
| GET | /api/communities/:id | Get one by id | Member, Admin |
| POST | /api/communities | Create community | Admin |
| PATCH | /api/communities/:id | Update community | Admin |
| DELETE | /api/communities/:id | Delete community | Admin |