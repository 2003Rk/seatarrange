# Architecture Documentation

## System Overview

The Seat Designer Module is built using a modern, component-based architecture with clear separation of concerns.

```
┌─────────────────────────────────────────────────────────────┐
│                        User Interface                        │
├─────────────────────┬───────────────────────────────────────┤
│   Admin Designer    │      User Selection                   │
│   - Canvas Editor   │      - Seat Picker                    │
│   - Sidebar         │      - Booking Panel                  │
│   - Properties      │      - Price Calculator               │
└─────────────────────┴───────────────────────────────────────┘
           │                            │
           ├────────────────────────────┤
           │     State Management       │
           │       (Zustand)            │
           ├────────────────────────────┤
           │                            │
           ├────────────────────────────┤
           │      API Layer             │
           │    (Next.js Routes)        │
           └────────────────────────────┘
                       │
                       ▼
              ┌───────────────┐
              │   MongoDB     │
              └───────────────┘
```

## Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router for server-side rendering and routing
- **TypeScript**: Type-safe code with excellent IDE support
- **React**: Component-based UI library
- **Konva.js**: High-performance 2D canvas library for interactive graphics
- **React-Konva**: React bindings for Konva.js
- **Zustand**: Lightweight state management library
- **TailwindCSS**: Utility-first CSS framework

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **MongoDB**: NoSQL database for flexible data storage
- **MongoDB Driver**: Native Node.js MongoDB driver

## Architecture Patterns

### 1. State Management (Zustand)

We use Zustand for centralized state management with two main stores:

#### DesignerStore
- Manages seat layout data
- Handles seat creation, editing, deletion
- Manages canvas state (zoom, pan, selection)
- Provides bulk operations (copy, paste, multi-edit)

#### UserSelectionStore
- Manages customer seat selection
- Tracks selected seats
- Calculates total price
- Validates seat availability

### 2. Component Architecture

#### Container Components
- Pages (`app/*/page.tsx`)
- Manage data fetching and routing
- Connect stores to presentational components

#### Presentational Components
- UI components (`components/*.tsx`)
- Receive data via props
- Emit events to parent components
- No direct store access (except canvas components)

### 3. Data Flow

```
User Action
    ↓
Component Handler
    ↓
Zustand Store Action
    ↓
State Update
    ↓
Component Re-render
    ↓
Optional API Call (save/load)
    ↓
MongoDB Persistence
```

## Key Components

### SeatDesignerCanvas
**Purpose**: Interactive canvas for seat layout design

**Features**:
- Drag and drop seats
- Zoom/pan controls
- Multi-selection
- Grid snapping
- Real-time updates

**Technologies**: Konva.js, React-Konva

### DesignerSidebar
**Purpose**: Control panel for creating and managing seats

**Features**:
- Tool selection (select, add seat)
- Grid settings
- Row/block creation
- Bulk operations
- Save/load layouts

### PropertiesPanel
**Purpose**: Edit properties of selected seats

**Features**:
- Single/multi-selection editing
- Label, category, price, status editing
- Position controls
- Live preview

### UserSeatSelection
**Purpose**: Customer-facing seat selection interface

**Features**:
- Interactive seat clicking
- Visual feedback (colors)
- Price calculation
- Booking simulation

## Data Model

### Seat Entity
```typescript
{
  id: string;              // Unique identifier
  x: number;               // Canvas X position
  y: number;               // Canvas Y position
  category: 'normal' | 'vip' | 'premium';
  price: number;           // Seat price
  status: 'available' | 'booked' | 'blocked' | 'selected';
  label: string;           // Display label
  rotation?: number;       // Optional rotation angle
  width?: number;          // Optional custom width
  height?: number;         // Optional custom height
}
```

### SeatLayout Entity
```typescript
{
  _id: ObjectId;           // MongoDB ID
  name: string;            // Layout name
  seats: Seat[];           // Array of seats
  createdAt: Date;         // Creation timestamp
  updatedAt: Date;         // Last update timestamp
}
```

## API Design

### REST API Endpoints

#### POST /api/seats/save
Save a seat layout to database

**Request Body**:
```json
{
  "name": "Main Hall Layout",
  "seats": [...]
}
```

**Response**:
```json
{
  "success": true,
  "id": "507f1f77bcf86cd799439011",
  "message": "Layout saved successfully"
}
```

#### GET /api/seats/load
Load saved layouts

**Query Parameters**:
- `id` (optional): Specific layout ID

**Response**:
```json
{
  "success": true,
  "layouts": [...]
}
```

## Performance Optimizations

### 1. Canvas Rendering
- Konva.js uses canvas for high-performance rendering
- Only visible seats are rendered (viewport culling)
- Throttled drag events to prevent jank

### 2. State Updates
- Zustand provides minimal re-renders
- Component-level memoization where needed
- Batch state updates for bulk operations

### 3. Database Queries
- Connection pooling for MongoDB
- Indexed queries on layout ID
- Cached database connections in serverless

## Security Considerations

### Input Validation
- Validate all user inputs
- Sanitize seat data before saving
- Check data types and ranges

### API Security
- Rate limiting (implement in production)
- Authentication (add JWT/session)
- CORS configuration

### Database Security
- Use environment variables for connection strings
- Enable MongoDB authentication
- Implement role-based access control

## Scalability

### Horizontal Scaling
- Stateless API design
- Database connection pooling
- Deploy to serverless platforms (Vercel)

### Data Sharding
- Partition layouts by venue/event
- Use MongoDB sharding for large datasets

### Caching
- Implement Redis for frequently accessed layouts
- Cache seat availability status
- Use CDN for static assets

## Testing Strategy

### Unit Tests
- Test Zustand store actions
- Test utility functions
- Test API route handlers

### Integration Tests
- Test component interactions
- Test API + database flow
- Test user workflows

### E2E Tests
- Test complete user journeys
- Test designer workflow
- Test selection workflow

## Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Vercel Deployment
1. Connect GitHub repository
2. Configure environment variables
3. Deploy automatically on push

### Environment Variables
```env
MONGODB_URI=<connection-string>
NEXT_PUBLIC_API_URL=<api-url>
```

## Monitoring & Logging

### Application Logs
- Log API requests/responses
- Log database operations
- Log errors and exceptions

### Monitoring Metrics
- API response times
- Database query performance
- Canvas rendering performance
- User interaction events

## Future Enhancements

### Phase 1
- [ ] Undo/redo functionality
- [ ] Export layouts as images
- [ ] Import layouts from files
- [ ] Keyboard shortcuts guide

### Phase 2
- [ ] Real-time collaboration
- [ ] WebSocket for live updates
- [ ] Advanced seat shapes
- [ ] Custom seat icons

### Phase 3
- [ ] Analytics dashboard
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Mobile responsive design

### Phase 4
- [ ] Multi-venue support
- [ ] Event management
- [ ] Ticket generation
- [ ] QR code scanning

## Code Style & Conventions

### TypeScript
- Strict mode enabled
- Explicit types for all functions
- Interface over type when possible
- Descriptive naming

### React
- Functional components
- Hooks for state management
- Props destructuring
- Component composition

### CSS
- TailwindCSS utility classes
- Responsive design first
- Consistent spacing/sizing
- Dark theme by default

## Troubleshooting Guide

### Common Issues

**Canvas not rendering**
- Check Konva.js is installed
- Verify Stage dimensions
- Check console for errors

**State not updating**
- Verify Zustand store actions
- Check component subscriptions
- Use React DevTools

**Database connection fails**
- Check MongoDB is running
- Verify connection string
- Check network access

**Build errors**
- Clear `.next` folder
- Delete `node_modules`
- Reinstall dependencies

## Contributing Guidelines

### Code Review Process
1. Create feature branch
2. Write tests
3. Update documentation
4. Submit pull request
5. Address review comments

### Commit Messages
- Use conventional commits
- Clear, descriptive messages
- Reference issue numbers

### Documentation
- Update README for new features
- Add inline code comments
- Document API changes
- Update architecture docs

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Maintainer**: Development Team
