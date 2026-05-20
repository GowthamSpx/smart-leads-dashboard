# Smart Leads Dashboard API Documentation

Base URL: `http://localhost:5000/api`

## Response Format

```json
{
  "success": true,
  "message": "Message text",
  "data": {}
}
```

## Auth

### Register
`POST /auth/register`

Body:
```json
{
  "name": "Gowtham S",
  "email": "gowtham@example.com",
  "password": "password123",
  "role": "admin"
}
```

Roles: `admin`, `sales`

### Login
`POST /auth/login`

Body:
```json
{
  "email": "gowtham@example.com",
  "password": "password123"
}
```

Returns JWT token. Use it as:

`Authorization: Bearer <token>`

## Leads

All lead APIs are protected.

### Create Lead
`POST /leads`

Body:
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "Qualified",
  "source": "Instagram"
}
```

### Get Leads with Filters + Pagination
`GET /leads?page=1&status=Qualified&source=Instagram&search=Rahul&sort=latest`

Query params:
- `page`: page number
- `status`: `New`, `Contacted`, `Qualified`, `Lost`
- `source`: `Website`, `Instagram`, `Referral`
- `search`: searches name or email
- `sort`: `latest` or `oldest`

Pagination limit is fixed at 10 records per page.

### Get Single Lead
`GET /leads/:id`

### Update Lead
`PUT /leads/:id`

Body can include any of:
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "status": "Contacted",
  "source": "Website"
}
```

### Delete Lead
`DELETE /leads/:id`

Only `admin` users can delete leads.
