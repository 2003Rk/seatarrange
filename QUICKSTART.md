# Quick Start Guide

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up MongoDB:
   - **Option A**: Local MongoDB
     ```bash
     # Install MongoDB (macOS)
     brew tap mongodb/brew
     brew install mongodb-community
     
     # Start MongoDB
     brew services start mongodb-community
     ```
   
   - **Option B**: MongoDB Atlas (Cloud)
     - Create account at https://www.mongodb.com/cloud/atlas
     - Create cluster
     - Get connection string
     - Update `.env.local` with your connection string

3. Configure environment:
```bash
cp .env.local.example .env.local
# Edit .env.local with your MongoDB connection string
```

4. Run development server:
```bash
npm run dev
```

5. Open browser:
```
http://localhost:3000
```

## First Steps

### 1. Create Your First Layout (Admin Designer)

1. Go to http://localhost:3000/designer
2. Click "Create Block"
3. Enter:
   - Rows: 5
   - Seats Per Row: 10
   - Category: Normal
   - Price: 100
4. Click "Create Block" button
5. Drag and position the block on canvas
6. Click "Save Layout"

### 2. Test User Selection

1. Go to http://localhost:3000/selection
2. Click on seats to select them
3. See total price update
4. Click "Book Now" to simulate booking

## Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Troubleshooting

**Port 3000 already in use?**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

**MongoDB connection error?**
- Check if MongoDB is running: `brew services list`
- Verify connection string in `.env.local`

**TypeScript errors?**
```bash
# Clean build and reinstall
rm -rf .next node_modules
npm install
```

## Next Steps

- Read full README.md for detailed documentation
- Customize seat categories and colors in `types/seat.ts`
- Add payment integration to the booking flow
- Deploy to Vercel for production use

Happy building! 🚀
