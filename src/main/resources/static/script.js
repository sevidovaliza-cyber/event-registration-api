
const API_URL = "/api/events";

const eventForm = document.getElementById("eventForm");
const eventId = document.getElementById("eventId");
const titleInput = document.getElementById("title");
const locationInput = document.getElementById("location");
const tableBody = document.getElementById("eventTableBody");
const message = document.getElementById("message");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");


// Display messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}


// Load all events (GET)
async function loadEvents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load events");
        }

        const events = await response.json();

        renderEvents(events);
        updateStatistics(events);

    } catch (error) {
        showMessage(
            "Cannot load events. Check the server connection.",
            "error"
        );
    }
}


// Display events in the table
function renderEvents(events) {
    tableBody.textContent = "";

    if (events.length === 0) {
        const row = tableBody.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 4;
        cell.textContent = "No events yet";

        return;
    }

    events.forEach(event => {
        const row = tableBody.insertRow();

        row.insertCell().textContent = event.id;
        row.insertCell().textContent = event.title;
        row.insertCell().textContent = event.location;

        const actions = row.insertCell();

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editEvent(event);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteEvent(event.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
    });
}


// Update event statistics
function updateStatistics(events) {
    document.getElementById("totalEvents").textContent =
        events.length;

    const locationStats =
        document.getElementById("locationStats");

    locationStats.textContent = "";

    const locations = new Map();

    events.forEach(event => {
        const location = event.location;

        locations.set(
            location,
            (locations.get(location) || 0) + 1
        );
    });

    if (events.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No statistics available";
        locationStats.appendChild(item);
    }

    locations.forEach((count, location) => {
        const item = document.createElement("li");

        item.textContent = `${location}: ${count}`;

        locationStats.appendChild(item);
    });
}


// Add or update an event (POST / PUT)
eventForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const location = locationInput.value.trim();
    const id = eventId.value;

    // Client-side validation
    if (!title || !location) {
        showMessage(
            "Title and location cannot be empty.",
            "error"
        );
        return;
    }

    const event = {
        title: title,
        location: location
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(event)
        });

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status}`
            );
        }

        resetForm();

        showMessage(
            id
                ? "Event updated successfully!"
                : "Event added successfully!",
            "success"
        );

        await loadEvents();

    } catch (error) {
        showMessage(
            "Failed to save event. " + error.message,
            "error"
        );
    }
});


// Fill the form for editing
function editEvent(event) {
    eventId.value = event.id;
    titleInput.value = event.title;
    locationInput.value = event.location;

    formTitle.textContent = "Edit Event";
    submitButton.textContent = "Update Event";
    cancelButton.hidden = false;

    message.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Delete an event (DELETE)
async function deleteEvent(id) {
    if (!confirm("Are you sure you want to delete this event?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(
                `Delete failed: ${response.status}`
            );
        }

        // DELETE may return 204 No Content.
        // Do not call response.json().

        if (eventId.value === String(id)) {
            resetForm();
        }

        showMessage(
            "Event deleted successfully!",
            "success"
        );

        await loadEvents();

    } catch (error) {
        showMessage(
            "Failed to delete event. " + error.message,
            "error"
        );
    }
}


// Reset the form
function resetForm() {
    eventForm.reset();
    eventId.value = "";

    formTitle.textContent = "Add New Event";
    submitButton.textContent = "Add Event";
    cancelButton.hidden = true;
}


// Cancel editing
cancelButton.addEventListener("click", () => {
    resetForm();
    message.textContent = "";
});


// Load events when the page opens
loadEvents();
