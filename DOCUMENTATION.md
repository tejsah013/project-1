# Society Management System - Complete Documentation

## 1. Proposed System

### 1.1 Scope
The Society Management System covers digital management of residential society operations including:
- User authentication and role-based access (Admin, Resident)
- Flat allocation and resident management
- Maintenance payment tracking and processing
- Notice dissemination
- Complaint logging and resolution
- Dashboard analytics for admins

**Out of Scope:** Real payment gateways, hardware IoT integration, mobile app, advanced reporting.

### 1.2 Objective
- Streamline society administration with digital tools
- Enable residents for self-service (payments, complaints, notices)
- Reduce paperwork and manual tracking
- Provide real-time visibility into payments and issues
- Ensure secure, role-based access to sensitive data

### 1.3 H/W & S/W Constraints
**Hardware:**
- Server: 4GB RAM, 2-core CPU, 50GB storage (for MongoDB)
- Client: Modern browser (Chrome 90+, Firefox 85+), 2GB RAM

**Software:**
- Node.js v18+
- MongoDB v6+ (local or Atlas)
- npm v9+
- React-compatible browser

### 1.4 Advantages
| Advantage | Description |
|-----------|-------------|
| Digital Access | 24/7 access via web |
| Role-based Security | Admins/residents see only relevant data |
| Paperless | Reduces printing/tracking errors |
| Scalable | MongoDB handles growth |
| User-friendly | Tailwind-powered responsive UI |

### 1.5 Limitation
- No production payment integration (simulated)
- Web-only (no native mobile)
- Basic analytics (no charts/exports)
- Local deployment (no cloud PaaS)
- Manual flat seeding

## 2. Environment Specification

### 2.1 Hardware and Software

**Hardware Requirements:**
```
- Development: Intel i5, 8GB RAM, 256GB SSD
- Production Server: AWS t3.medium or equivalent
- Database: MongoDB Atlas M10 cluster
```

**Software Stack:**

**Frontend:**
| Tech | Version |
|------|---------|
| React | 19.2.0 |
| Vite | 7.3.1 |
| Tailwind CSS | 4.2.0 |
| React Router | 7.13.0 |

**Backend:**
| Tech | Version |
|------|---------|
| Node.js | 20.x |
| Express | 4.21.0 |
| Mongoose | 8.5.0 |
| JWT | 9.0.2 |

## 3. System Planning

### 3.1 Feasibility Study
**Technical:** Proven MERN stack, libraries available.
**Economic:** Open-source, low hosting costs (~$10/mo Atlas + EC2).
**Operational:** Intuitive UI, minimal training.
**Legal:** GDPR-compliant data handling.

### 3.2 Software Engineering Model
**Agile (Scrum):** Iterative sprints with user feedback.
- Sprint 1: Auth + User mgmt
- Sprint 2: Flats + Payments
- Sprint 3: Notices + Complaints
- Sprint 4: Dashboards + UI polish

### 3.3 Risk Analysis
| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| DB Connection | Low | High | Retry logic, Atlas fallback |
| JWT Vulnerability | Medium | High | Short expiry, secure secrets |
| Frontend Build Fail | Low | Medium | CI/CD pipelines |
| User Adoption | Medium | Low | Training sessions |

### 3.4 Project Schedule
**Gantt Chart (ASCII):**

```
Phase          | W1 | W2 | W3 | W4 | W5 | W6 | W7 | W8 |
----------------|----|----|----|----|----|----|----|----|
Req Analysis    | XX |    |    |    |    |    |    |    |
Design          |    | XX | XX |    |    |    |    |    |
Backend Dev     |    |    | XX | XX | XX |    |    |    |
Frontend Dev    |    |    |    | XX | XX | XX |    |    |
Testing         |    |    |    |    |    | XX | XX |    |
Deployment      |    |    |    |    |    |    |    | XX |
```

Total: 8 weeks.

#### 3.4.1 Task Dependency
| Task | Depends On |
|------|------------|
| Backend Auth | Req Analysis |
| Models CRUD | Design |
| Frontend Pages | Backend APIs |
| Testing | Full Dev |
| Deploy | Testing |

## 4. System Analysis

### 4.1 Detailed SRS

**Functional Requirements:**
1. FR1: User register/login with role selection
2. FR2: Admin CRUD all entities
3. FR3: Resident view/submit own data only
4. FR4: JWT-protected APIs
5. FR5: Responsive UI all devices

**Non-Functional:**
- Performance: <2s API response
- Security: HTTPS, hashed pwds
- Scalability: 1000+ users
- Usability: Intuitive nav

### 4.2 Class Diagram (ASCII UML)
```
+----------+     +----------+     +----------+
|   User   |-----|   Flat   |-----| Payment  |
+----------+     +----------+     +----------+
| name     |     | flatNo   |     | amount   |
| email    |     | owner    |     | status   |
| role     |     | block    |     | month    |
| flatId   |     +----------+     +----------+
+----------+
      |
      | 1
      | *
+----------+     +----------+
| Notice   |<----|Complaint |
| title    |     | title    |
| content  |     | desc     |
+----------+     | status   |
                 +----------+
```

### 4.3 Activity Diagram - Complaint Flow (ASCII)
```
[Resident Login] --> [Submit Complaint]
                     |
                [Admin Login]
                     |
                [View Complaints] --> [Update Status]
                     |                 |
                 [Notify Resident] <-- [Resolve?]
```

### 4.4 Sequence Diagram - Login (ASCII)
```
User    Frontend  Backend  MongoDB
 |         |        |         |
 |---login req---->|         |
 |         |---validate----->|
 |         |<--creds ok----- |
 |<--JWT token-----|         |
```

## 5. System Design

### 5.1 Database Design
**ER Diagram (ASCII):**
```
User --1:N--> Flat --1:N--> Payment
     |
1:N Notice <--1-- Complaint <--1-- User
```

**Schemas:** (From models)
- User: name, email, password, role, flat ref
- Flat: flatNumber, block, owner details
- etc. (detailed in existing docs)

### 5.2 Interface Design
**Key Screens:**
1. Login/Register: Form + validation
2. Admin Dashboard: Stats cards (Tailwind grids)
3. Resident Profile: Editable form
4. Tables: Responsive DataTables for lists
5. Forms: Tailwind inputs, modals

## 6. Application Testing

### 6.1 Unit Testing
**Backend (Mocha/Chai planned):**
- UserController: createUser valid/invalid
- Auth: login success/fail

**Frontend (React Testing Lib):**
- AuthContext: login state change

### 6.2 Integration Testing
| Test Case | Expected |
|-----------|----------|
| Admin add flat + resident assign | Success, refs linked |
| Resident pay + history | Status 'paid' |
| Full flow: Register -> Login -> CRUD | All APIs 200 |

**Test Coverage:** 80% target.

## 7. Future Enhancements
1. Razorpay/Stripe integration
2. React Native mobile app
3. Advanced charts (Recharts)
4. PDF reports/notices
5. SMS/Email notifications (Twilio)
6. Multi-society support

## 8. Conclusion
Society Management System successfully digitizes core operations with secure, scalable MERN architecture. Meets all objectives with room for production enhancements. Ready for deployment.

## 9. References
1. MERN Stack Tutorial - freeCodeCamp
2. TailwindCSS Docs v4
3. Mongoose Official Guide
4. React 19 Router Patterns
5. MongoDB Atlas Best Practices

*Documentation Complete - Society Management System v1.0*

