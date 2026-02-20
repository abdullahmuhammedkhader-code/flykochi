let flights = []

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('userinput')
    const cardContainer = document.getElementById('Flightcard')
    
    
    if(sessionStorage.getItem('flights')) {
        flights = JSON.parse(sessionStorage.getItem('flights'))
        showFlights()
    }
    

    form.onsubmit = function(e) {
        e.preventDefault()
        const inputs = form.querySelectorAll('input:not([type="hidden"])')
        const flightData = {
            from: inputs[0].value ,
            to: inputs[1].value ,
            fromCode: inputs[2].value,
            toCode: inputs[3].value ,
            departDate: inputs[4].value ,
            returnDate: inputs[5].value ,
            passengers: inputs[6].value ,
            id: Date.now()
        }
        
        flights.push(flightData)
        sessionStorage.setItem('flights', JSON.stringify(flights))
        form.reset()
        showFlights()
    }
    
    // **DELEGATION** - Listen for clicks on the container (works for dynamic buttons)
    cardContainer.addEventListener('click', function(e) {
        if(e.target.classList.contains('btn-edit')) {
            const flightCard = e.target.closest('.flight-card')
            const index = Array.from(cardContainer.children).indexOf(flightCard)
            editFlight(index)
        }
        else if(e.target.classList.contains('btn-delete')) {
            const flightCard = e.target.closest('.flight-card')
            const index = Array.from(cardContainer.children).indexOf(flightCard)
            deleteFlight(index)
        }
    })
})

function showFlights() {
    const container = document.getElementById('Flightcard')
    container.innerHTML = ''
    
    if(flights.length === 0) {
        container.innerHTML = '<p class="text-center py-5">No flights booked</p>'
        return
    }
    
    flights.forEach((flight, index) => {
        const randompricer = Math.floor(Math.random()*7000)
        const departDate = new Date(flight.departDate).toLocaleDateString('en-IN', {day:'numeric', month:'short'})
        const returnDate = new Date(flight.returnDate).toLocaleDateString('en-IN', {day:'numeric', month:'short'})
        
        container.innerHTML += `
        <div class="flight-card mb-4">
            <div class="card-header">
                <div class="airline-logo">
                    <div class="logo-bg">FK</div>
                </div>
                <div class="flight-info">
                    <div class="flight-code">FK${(index+1).toString().padStart(3,'0')} • Direct</div>
                    <h3 class="airline">${flight.from} → ${flight.to}</h3>
                </div>
                <div class="flight-time">
                    <div class="big-time">${departDate}</div>
                    <div class="big-time">${returnDate}</div>                    
                    <div class="duration">2h 20m</div>
                </div>
            </div>
            <div class="route-path">
                <div class="city from">
                    <div class="city-name">${flight.from}</div>
                    <div class="airport">${flight.fromCode}</div>
                </div>
                <div class="flight-path">
                    <svg width="60" height="60" viewBox="0 0 24 24">
                        <path d="M2 12h10M14 12l4 4m0 0l-4-4m4 4v-8" stroke="#0CACAA" stroke-width="2"/>
                        <circle cx="18" cy="12" r="2" fill="#0CACAA"/>
                    </svg>
                    <span>Nonstop</span>
                </div>
                <div class="city to">
                    <div class="city-name">${flight.to}</div>
                    <div class="airport">${flight.toCode}</div>
                </div>
            </div>
            <div class="card-footer">
                <div class="price-section">
                    <div class="price">₹ ${randompricer}</div>
                    <div class="per-person">${flight.passengers} Passenger</div>
                </div>
                <div class="actions">
                    <button class="btn-edit">Edit</button>
                    <button class="btn-delete">Delete</button>
                </div>
            </div>
        </div>
        `
    })
}

function editFlight(index) {
    const form = document.getElementById('userinput')
    const flight = flights[index]
    
    // Fill form
    const inputs = form.querySelectorAll('input:not([type="hidden"])')
    inputs[0].value = flight.from
    inputs[1].value = flight.to
    inputs[2].value = flight.fromCode
    inputs[3].value = flight.toCode
    inputs[4].value = flight.departDate
    inputs[5].value = flight.returnDate
    inputs[6].value = flight.passengers
    
    form.scrollIntoView({behavior: 'smooth'})
}

function deleteFlight(index) {
    if(confirm('Delete this flight?')) {
        flights.splice(index, 1)
        sessionStorage.setItem('flights', JSON.stringify(flights))
        showFlights()
    }
}
