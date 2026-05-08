# MERN Admin Panel Overview

## Folder Structure

```text
backend/
  controllers/
    authController.js
    dashboardController.js
    serviceAdminController.js
    teamAdminController.js
    testimonialAdminController.js
    blogAdminController.js
    messageAdminController.js
    settingsAdminController.js
    publicCmsController.js
  middleware/
    authMiddleware.js
    errorMiddleware.js
  models/
    AdminUser.js
    Service.js
    TeamMember.js
    Testimonial.js
    BlogPost.js
    ContactMessage.js
    WebsiteSetting.js
  routes/
    adminAuthRoutes.js
    adminDashboardRoutes.js
    adminServiceRoutes.js
    adminTeamRoutes.js
    adminTestimonialRoutes.js
    adminBlogRoutes.js
    adminMessageRoutes.js
    adminSettingsRoutes.js
    publicCmsRoutes.js
  utils/
    generateToken.js
    slugify.js
    upload.js
    seedAdminUser.js

frontend/src/admin/
  AdminApp.js
  admin.css
  api.js
  auth/
    AuthContext.js
    ProtectedRoute.js
  components/
    AdminLayout.js
    EntityManagerPage.js
    RichTextEditor.js
  pages/
    LoginPage.js
    DashboardPage.js
    ServicesPage.js
    TeamPage.js
    TestimonialsPage.js
    BlogPage.js
    MessagesPage.js
    SettingsPage.js
    SecurityPage.js
```

## MongoDB Schemas

- `AdminUser`: admin credentials, role, activation status, login metadata.
- `Service`: title, slug, description, image, active/inactive status.
- `TeamMember`: name, designation, bio, image, social links, active/inactive status.
- `Testimonial`: client name, review text, image, rating, approval state.
- `BlogPost`: title, slug, excerpt, rich HTML content, featured image, draft/published status, author, published date.
- `ContactMessage`: contact form submission plus `read` flag for inbox management.
- `WebsiteSetting`: logo, phone, email, address, social links, footer content.

## REST API Structure

### Auth

- `POST /api/admin/auth/login`
- `GET /api/admin/auth/profile`
- `POST /api/admin/auth/change-password`

### Dashboard

- `GET /api/admin/dashboard`

### CRUD Modules

- `GET|POST /api/admin/services`
- `PUT|DELETE /api/admin/services/:id`
- `GET|POST /api/admin/team`
- `PUT|DELETE /api/admin/team/:id`
- `GET|POST /api/admin/testimonials`
- `PUT|DELETE /api/admin/testimonials/:id`
- `GET|POST /api/admin/blogs`
- `PUT|DELETE /api/admin/blogs/:id`
- `GET /api/admin/messages`
- `PATCH /api/admin/messages/:id`
- `DELETE /api/admin/messages/:id`
- `GET /api/admin/settings`
- `PUT /api/admin/settings`

### Public Read API

- `GET /api/cms/services`
- `GET /api/cms/team`
- `GET /api/cms/testimonials`
- `GET /api/cms/blogs`
- `GET /api/cms/settings`

## Authentication Middleware

- `protect`: validates JWT, loads the admin user, blocks unauthenticated access.
- `authorize(...roles)`: restricts routes like delete actions and website settings to `super-admin`.

## Example Controller Flow

- Login validates credentials, updates `lastLoginAt`, and returns a JWT.
- CRUD controllers validate required fields, handle Multer image uploads, save MongoDB documents, and return REST-style JSON responses.
- Dashboard controller aggregates collection counts for cards and simple analytics charts.

## React Admin Layout

- `/admin/login` is the public admin entry point.
- `/admin/*` is wrapped by `AuthProvider`, `ProtectedRoute`, and `AdminLayout`.
- Shared `EntityManagerPage` drives most CRUD screens.
- `RichTextEditor` provides a lightweight HTML editor for blog content.
- `admin.css` contains the responsive dashboard styling.

## Default Seeded Credentials

- Email: `admin@torado.com`
- Password: `Admin@123`

Change these with `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `backend/.env`.
