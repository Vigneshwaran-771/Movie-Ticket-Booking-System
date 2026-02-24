const movies = [
            { 
                id: 1, 
                name: "Avengers: Endgame", 
                price: 12, 
                poster: "🎬", 
                duration: "3h 2m", 
                rating: "PG-13",
                bookedSeats: ["A3", "A4", "B5", "B6", "C7", "D2", "D3", "E4", "E5"]
            },
            { 
                id: 2, 
                name: "The Batman", 
                price: 10, 
                poster: "🦇", 
                duration: "2h 56m", 
                rating: "PG-13",
                bookedSeats: ["A1", "A2", "B3", "B4", "C5", "C6", "D7", "D8", "E9", "E10"]
            },
            { 
                id: 3, 
                name: "Dune: Part Two", 
                price: 11, 
                poster: "🏜️", 
                duration: "2h 46m", 
                rating: "PG-13",
                bookedSeats: ["F1", "F2", "G3", "G4", "H5", "H6", "I7", "I8", "J9", "J10"]
            },
            { 
                id: 4, 
                name: "Oppenheimer", 
                price: 9, 
                poster: "💥", 
                duration: "3h", 
                rating: "R",
                bookedSeats: ["A5", "A6", "B7", "B8", "C9", "C10", "D1", "D2", "E3", "E4"]
            },
            { 
                id: 5, 
                name: "Barbie", 
                price: 8, 
                poster: "👠", 
                duration: "1h 54m", 
                rating: "PG-13",
                bookedSeats: ["F5", "F6", "G7", "G8", "H9", "H10", "I1", "I2", "J3", "J4"]
            },
            { 
                id: 6, 
                name: "Interstellar", 
                price: 7, 
                poster: "🚀", 
                duration: "2h 49m", 
                rating: "PG-13",
                bookedSeats: ["A7", "A8", "B9", "B10", "C1", "C2", "D3", "D4", "E5", "E6"]
            }
        ];

        // Initialize variables
        let selectedMovie = null;
        let selectedSeats = [];

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderMovies();
            updateSummary();
        });

        // Render movie selection
        function renderMovies() {
            const movieGrid = document.getElementById('movieGrid');
            movieGrid.innerHTML = movies.map(movie => `
                <div class="movie-card ${selectedMovie?.id === movie.id ? 'selected' : ''}" 
                     onclick="selectMovie(${movie.id})">
                    <div class="movie-poster">${movie.poster}</div>
                    <div class="movie-title">${movie.name}</div>
                    <div class="movie-price">$${movie.price}</div>
                    <div style="font-size:0.8em; margin-top:5px;">${movie.duration} • ${movie.rating}</div>
                </div>
            `).join('');
        }

        // Render seat map for selected movie
        function renderSeats() {
            const seatMap = document.getElementById('seatMap');
            const seatSelectionArea = document.getElementById('seatSelectionArea');
            const noSelectionMessage = document.getElementById('noSelectionMessage');
            
            if (!selectedMovie) {
                seatSelectionArea.style.display = 'none';
                noSelectionMessage.style.display = 'block';
                return;
            }
            
            seatSelectionArea.style.display = 'block';
            noSelectionMessage.style.display = 'none';
            seatMap.innerHTML = '';
            
            // Get booked seats for selected movie
            const bookedSeats = selectedMovie.bookedSeats || [];
            
            // Create seats A1-J10 (10 rows, 10 columns)
            for (let row = 0; row < 10; row++) {
                for (let col = 1; col <= 10; col++) {
                    const seatId = `${String.fromCharCode(65 + row)}${col}`;
                    const isBooked = bookedSeats.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);
                    
                    const seat = document.createElement('div');
                    seat.className = `seat ${isSelected ? 'selected' : ''} ${isBooked ? 'booked' : ''}`;
                    seat.textContent = seatId;
                    seat.onclick = function() {
                        if (!isBooked) {
                            toggleSeat(seatId);
                        }
                    };
                    seatMap.appendChild(seat);
                }
            }
        }

        // Select a movie
        function selectMovie(movieId) {
            selectedMovie = movies.find(m => m.id === movieId);
            selectedSeats = []; // Reset seat selection when changing movie
            renderMovies();
            renderSeats();
            updateSummary();
        }

        // Toggle seat selection
        function toggleSeat(seatId) {
            const index = selectedSeats.indexOf(seatId);
            if (index === -1) {
                selectedSeats.push(seatId);
            } else {
                selectedSeats.splice(index, 1);
            }
            renderSeats();
            updateSummary();
        }

        // Update booking summary
        function updateSummary() {
            const movieElem = document.getElementById('selectedMovie');
            const seatsElem = document.getElementById('selectedSeats');
            const priceElem = document.getElementById('totalPrice');
            const totalElem = document.getElementById('finalTotal');
            const bookBtn = document.getElementById('bookBtn');
            
            if (selectedMovie) {
                movieElem.innerHTML = `Movie: <span style="color:#ffd700">${selectedMovie.name}</span>`;
                priceElem.innerHTML = `Price per ticket: <span style="color:#4CAF50">$${selectedMovie.price}</span>`;
                bookBtn.disabled = false;
            } else {
                movieElem.innerHTML = `Movie: <span style="color:#ffd700">None selected</span>`;
                priceElem.innerHTML = `Price per ticket: <span style="color:#4CAF50">$0</span>`;
                bookBtn.disabled = true;
            }
            
            if (selectedSeats.length > 0) {
                seatsElem.innerHTML = `Seats: <span style="color:#ffd700">${selectedSeats.join(', ')}</span> (${selectedSeats.length} seat${selectedSeats.length > 1 ? 's' : ''})`;
            } else {
                seatsElem.innerHTML = `Seats: <span style="color:#ffd700">None selected</span>`;
                bookBtn.disabled = true;
            }
            
            const total = selectedMovie ? selectedMovie.price * selectedSeats.length : 0;
            totalElem.textContent = `Total: $${total.toFixed(2)}`;
            
            // Enable button only if both movie and seats are selected
            bookBtn.disabled = !(selectedMovie && selectedSeats.length > 0);
        }

        // Confirm booking
        function confirmBooking() {
            if (!selectedMovie || selectedSeats.length === 0) {
                alert('Please select a movie and at least one seat!');
                return;
            }
            
            // Add selected seats to booked seats for this movie
            selectedMovie.bookedSeats = [...selectedMovie.bookedSeats, ...selectedSeats];
            
            // Show confirmation
            const confirmation = document.getElementById('confirmation');
            const details = document.getElementById('confirmationDetails');
            
            details.innerHTML = `
                <strong>${selectedMovie.name}</strong><br>
                Seats: ${selectedSeats.join(', ')}<br>
                Total: <strong>$${(selectedMovie.price * selectedSeats.length).toFixed(2)}</strong><br>
                Booking ID: ${generateBookingId()}<br>
                <small>Please show this confirmation at the ticket counter.</small>
            `;
            
            confirmation.style.display = 'block';
            
            // Scroll to confirmation
            confirmation.scrollIntoView({ behavior: 'smooth' });
            
            // Reset selection for next booking
            selectedSeats = [];
            renderSeats();
            updateSummary();
        }

        // Generate random booking ID
        function generateBookingId() {
            return 'BK-' + Math.random().toString(36).substr(2, 8).toUpperCase();
        }

        // Reset booking
        function resetBooking() {
            selectedMovie = null;
            selectedSeats = [];
            document.getElementById('confirmation').style.display = 'none';
            renderMovies();
            renderSeats();
            updateSummary();
        }