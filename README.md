# Next.js Seat Designer Module 🎫

A complete, production-ready seat management system built with Next.js 14, TypeScript, Konva.js, and Zustand. Features an interactive admin designer and user-facing seat selection interface.

![Seat Designer](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Konva.js](https://img.shields.io/badge/Konva.js-9-red?style=for-the-badge)

## 🚀 Features

### Admin Designer
- **Interactive Canvas**: Drag, drop, zoom, and pan with Konva.js
- **Seat Creation**: Add individual seats, rows, or blocks
- **Bulk Operations**: Select multiple seats and edit properties simultaneously
- **Copy/Paste**: Duplicate seat arrangements quickly
- **Grid Snapping**: Align seats perfectly with customizable grid
- **Property Editing**: Edit seat labels, categories, prices, and status
- **Save/Load**: Persist layouts to MongoDB database

### User Selection
- **Interactive Selection**: Click seats to select/deselect
- **Real-time Pricing**: See total price update instantly
- **Status Visualization**: Color-coded seats (available, selected, booked)
- **Category Differentiation**: VIP, Premium, and Normal seats
- **Responsive**: Works on desktop and mobile devices

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Canvas**: Konva.js + React-Konva
- **State Management**: Zustand
- **Styling**: TailwindCSS
- **Database**: MongoDB
- **Icons**: Lucide React

## 🛠️ Installation

### Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup Steps

1. **Clone or extract the project**
   ```bash
   cd "SEAT ARRANGE"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Edit `.env.local`:
   ```env
   MONGODB_URI=mongodb://localhost:27017
   # Or use MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/seat_designer
   ```

4. **Start MongoDB** (if using local)
   ```bash
   mongod
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   ```
   http://localhost:3000
   ```

## 📱 Pages & Routes

### Home Page (`/`)
Landing page with navigation to designer and selection views.

### Admin Designer (`/designer`)
Full-featured seat layout designer with:
- Left Sidebar: Tools, grid settings, row/block creation, actions
- Center Canvas: Interactive Konva stage
- Right Panel: Properties editor for selected seats

### User Selection (`/selection`)
Customer-facing seat booking interface with:
- Interactive canvas for seat selection
- Side panel showing selected seats and total price
- Legend for seat status and categories

### API Routes

#### POST `/api/seats/save`
Save seat layout to database.

**Request:**
```json
{
  "name": "Main Hall",
  "seats": [
    {
      "id": "seat_1",
      "x": 100,
      "y": 100,
      "category": "vip",
      "price": 500,
      "status": "available",
      "label": "A1"
    }
  ]
}
```

#### GET `/api/seats/load`
Load saved layouts.

**Optional query param**: `?id=<layout_id>` to load specific layout.

**Response:**
```json
{
  "success": true,
  "layouts": [...]
}
```

## 🎨 Usage Guide

### Creating Seat Layouts

1. **Navigate to Designer** (`/designer`)

2. **Add Individual Seats**
   - Click "Add Seat" tool
   - Click on canvas to place seats
   - Edit properties in right panel

3. **Create Rows**
   - Enter seat count, category, price, and label
   - Click "Create Row"
   - Drag row to desired position

4. **Create Blocks**
   - Enter rows, seats per row, category, and price
   - Click "Create Block"
   - Arrange block on canvas

5. **Edit Seats**
   - Select single or multiple seats
   - Modify properties in right panel
   - Use bulk operations for efficiency

6. **Save Layout**
   - Click "Save Layout"
   - Layout stored in MongoDB

### User Seat Selection

1. **Navigate to Selection** (`/selection`)

2. **View Seats**
   - Zoom with mouse wheel
   - Pan by dragging canvas

3. **Select Seats**
   - Click available seats (green/purple/orange)
   - Selected seats turn blue
   - See selection summary in side panel

4. **Book Seats**
   - Review total price
   - Click "Book Now"

## 🎯 Keyboard Shortcuts

### Designer
- **Ctrl/Cmd + C**: Copy selected seats
- **Ctrl/Cmd + V**: Paste seats
- **Delete**: Delete selected seats
- **Ctrl/Cmd + A**: Select all seats

## 🗂️ Project Structure

```
SEAT ARRANGE/
├── app/
│   ├── api/
│   │   └── seats/
│   │       ├── save/route.ts       # Save layout API
│   │       └── load/route.ts       # Load layout API
│   ├── designer/
│   │   └── page.tsx                # Admin designer page
│   ├── selection/
│   │   └── page.tsx                # User selection page
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Home page
│   └── globals.css                 # Global styles
├── components/
│   ├── SeatDesignerCanvas.tsx      # Designer canvas
│   ├── DesignerSidebar.tsx         # Designer controls
│   ├── PropertiesPanel.tsx         # Seat properties editor
│   └── UserSeatSelection.tsx       # User selection UI
├── store/
│   ├── designerStore.ts            # Designer state (Zustand)
│   └── userSelectionStore.ts       # Selection state (Zustand)
├── types/
│   └── seat.ts                     # TypeScript types
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🔧 Configuration

### Seat Categories
Edit in `types/seat.ts`:
```typescript
export type SeatCategory = 'normal' | 'vip' | 'premium';
```

### Colors
Modify in `types/seat.ts`:
```typescript
export const SEAT_COLORS: Record<SeatCategory, string> = {
  normal: '#10b981',
  vip: '#a855f7',
  premium: '#f59e0b',
};
```

### Seat Size
Change in `types/seat.ts`:
```typescript
export const DEFAULT_SEAT_SIZE = 40;
export const DEFAULT_SEAT_SPACING = 10;
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
npm run build
npm start
```

## 📊 Data Structure

### Seat Object
```typescript
interface Seat {
  id: string;              // Unique identifier
  x: number;               // X position on canvas
  y: number;               // Y position on canvas
  category: SeatCategory;  // normal | vip | premium
  price: number;           // Seat price
  status: SeatStatus;      // available | booked | blocked | selected
  label: string;           // Display label (e.g., "A1")
  rotation?: number;       // Optional rotation
  width?: number;          // Optional custom width
  height?: number;         // Optional custom height
}
```

### Layout Object
```typescript
interface SeatLayout {
  id?: string;
  name: string;
  seats: Seat[];
  createdAt?: Date;
  updatedAt?: Date;
}
```

## 🎨 Customization

### Adding New Seat Category

1. Update type in `types/seat.ts`:
```typescript
export type SeatCategory = 'normal' | 'vip' | 'premium' | 'executive';
```

2. Add color:
```typescript
export const SEAT_COLORS: Record<SeatCategory, string> = {
  // ... existing
  executive: '#ec4899',
};
```

3. Update UI dropdowns in components

### Custom Seat Shapes

Modify `SeatNode` component in `SeatDesignerCanvas.tsx`:
```tsx
// Replace Circle with Rect for rectangular seats
<Rect
  x={seat.x}
  y={seat.y}
  width={DEFAULT_SEAT_SIZE}
  height={DEFAULT_SEAT_SIZE}
  // ... other props
/>
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env.local`
- Verify network access for MongoDB Atlas

### Canvas Not Rendering
- Check browser console for errors
- Ensure all dependencies are installed
- Try clearing `.next` folder and rebuilding

### TypeScript Errors
```bash
npm run build
```
This will show all type errors.

## 📝 License

MIT License - Feel free to use in personal and commercial projects.

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📧 Support

For issues or questions:
- Open GitHub issue
- Check documentation above
- Review code comments

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Konva.js Tutorial](https://konvajs.org/docs/)
- [Zustand Guide](https://docs.pmnd.rs/zustand)
- [TailwindCSS](https://tailwindcss.com/docs)

## ✨ Features Roadmap

- [ ] Multiple layout templates
- [ ] Seat reservation timeout
- [ ] Payment integration
- [ ] Email confirmations
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Export layouts as images
- [ ] Undo/redo functionality
- [ ] Seat notes/comments

---

**Built with ❤️ using Next.js, TypeScript, and Konva.js**
