# Scorebook Backend

Express.js backend server for the Scorebook application.

## Endpoints

### Health Check
- `GET /api/health` - Check server status

### Scores
- `GET /api/scores` - Get all scores
- `GET /api/scores/:id` - Get score by ID
- `POST /api/scores` - Create new score
- `PUT /api/scores/:id` - Update score
- `DELETE /api/scores/:id` - Delete score

### Certificates
- `GET /api/certificates` - Get all certificates
- `GET /api/certificates/:id` - Get certificate by ID
- `POST /api/certificates` - Create new certificate
- `PUT /api/certificates/:id` - Update certificate
- `DELETE /api/certificates/:id` - Delete certificate

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `GET /api/students/:id/certificates` - Get student certificates
