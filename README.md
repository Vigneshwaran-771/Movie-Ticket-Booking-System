# 🎬 Movie Ticket Booking System

A modern, interactive movie ticket booking web application built with HTML, CSS, and JavaScript. Experience seamless movie selection and seat booking with real-time updates.

![Movie Ticket Booking](https://img.shields.io/badge/Movie-Ticket_Booking-blue?style=for-the-badge)
![HTML CSS JS](https://img.shields.io/badge/HTML-CSS_JS-orange?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-Design-green?style=for-the-badge)



### 🎥 Movie Selection
![Movie Selection](https://via.placeholder.com/800x450/0f0c29/ffffff?text=Movie+Selection+Interface)

### 💺 Seat Booking
![Seat Booking](https://via.placeholder.com/800x450/302b63/ffffff?text=Interactive+Seat+Map)

### 📋 Booking Summary
![Booking Summary](https://via.placeholder.com/800x450/24243e/ffffff?text=Booking+Confirmation)

## 🚀 Features

### 🎯 Core Features
- **Interactive Movie Selection**: Browse through a curated list of popular movies
- **Dynamic Seat Map**: Visual seat selection with real-time availability
- **Movie-Specific Seats**: Different seat availability for each movie
- **Real-time Pricing**: Automatic calculation of total cost
- **Booking Confirmation**: Instant booking confirmation with unique ID
- **Responsive Design**: Works seamlessly on all devices

### 🎨 User Experience
- **Visual Feedback**: Clear indicators for available, selected, and booked seats
- **Smooth Animations**: Hover effects and transitions for better interaction
- **Intuitive Interface**: Clean and modern design with easy navigation
- **Error Prevention**: Validation to prevent incomplete bookings

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Grid, Flexbox, CSS Animations
- **Design**: Gradient backgrounds, Modern UI components
- **Responsive**: Mobile-first approach with media queries



## 🎮 How to Use

### Local Setup
1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/movie-ticket-booking.git
   cd movie-ticket-booking
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - No server or build process required!

### Using the Application
1. **Select a Movie**
   - Browse through available movies
   - Click on a movie card to select it

2. **Choose Seats**
   - View the interactive seat map
   - Click on available seats (green) to select them
   - Selected seats turn gold, booked seats are red

3. **Review & Book**
   - Check your selection in the booking summary
   - Review total price
   - Click "Book Now" to confirm

4. **Confirmation**
   - Receive a unique booking ID
   - Option to book more tickets

## 🔧 Code Highlights

### Movie Data Structure
```javascript
const movies = [
    { 
        id: 1, 
        name: "Avengers: Endgame", 
        price: 12, 
        poster: "🎬", 
        duration: "3h 2m", 
        rating: "PG-13",
        bookedSeats: ["A3", "A4", "B5"] // Movie-specific seat availability
    }
];
```

### Seat Management
```javascript
// Dynamic seat rendering based on movie selection
function renderSeats() {
    const bookedSeats = selectedMovie.bookedSeats || [];
    // Generate seat grid with real-time availability
}
```

### Responsive Design
```css
@media (max-width: 768px) {
    .seat-map { grid-template-columns: repeat(8, 1fr); }
}
@media (max-width: 480px) {
    .seat-map { grid-template-columns: repeat(6, 1fr); }
}
```

## 🌟 Key Features in Detail

### 1. **Movie-Specific Seat Management**
- Each movie maintains its own booked seats
- Real-time seat availability updates
- Prevents double-booking scenarios

### 2. **Interactive UI Elements**
- Hover effects on movie cards and seats
- Visual feedback for all user actions
- Smooth transitions and animations

### 3. **Booking Validation**
- Prevents booking without movie selection
- Ensures at least one seat is selected
- Validates all inputs before confirmation

### 4. **Responsive Layout**
- Adapts to desktop, tablet, and mobile screens
- Optimized touch interactions for mobile devices
- Consistent experience across all platforms

## 📱 Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Chrome  | ✅ Full Support | Recommended |
| Firefox | ✅ Full Support | Recommended |
| Safari  | ✅ Full Support | Recommended |
| Edge    | ✅ Full Support | Recommended |
| Opera   | ✅ Full Support | Recommended |

## 🚀 Future Enhancements

### Planned Features
- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Showtime selection
- [ ] Email/SMS confirmation
- [ ] Admin dashboard
- [ ] Database integration
- [ ] Multiple theater support
- [ ] Movie trailers preview
- [ ] Rating and reviews

### Technical Improvements
- [ ] Convert to React/Vue.js
- [ ] Add backend with Node.js/Express
- [ ] Implement MongoDB/PostgreSQL
- [ ] Add unit tests
- [ ] Performance optimization
- [ ] PWA implementation


## 🙏 Acknowledgments

- **Icons**: Emoji icons for movie posters
- **Color Scheme**: Inspired by modern cinema aesthetics
- **Design Inspiration**: Modern booking platforms
- **Testing**: Community feedback and suggestions

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/movie-ticket-booking?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/movie-ticket-booking?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/movie-ticket-booking)
![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/movie-ticket-booking)


## ⭐ Support

If you like this project, please give it a ⭐ on GitHub!

---

<div align="center">
  
### 🎉 Ready to Book Your Movie Tickets?
  
[![Try Now](https://img.shields.io/badge/Try_Now-Live_Demo-blue?style=for-the-badge&logo=github)](https://yourusername.github.io/movie-ticket-booking)
[![Report Bug](https://img.shields.io/badge/Report_Bug-Issues-red?style=for-the-badge&logo=github)](https://github.com/yourusername/movie-ticket-booking/issues)
[![Request Feature](https://img.shields.io/badge/Request_Feature-Ideas-green?style=for-the-badge&logo=github)](https://github.com/yourusername/movie-ticket-booking/issues)

</div>

---

**Happy Coding!** 🚀

---

*Note: This is a frontend-only demonstration project. For production use, integrate with a backend server and database.*
