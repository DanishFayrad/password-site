const API_BASE_URL = 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const resData = await response.json();
        if (!response.ok) {
            throw new Error(resData.error || 'Something went wrong');
        }
        return resData;
    } catch (err) {
        if (err instanceof TypeError) {
            throw new Error('Unable to connect to backend. Make sure the server is running at http://localhost:5000');
        }
        throw err;
    }
}

const api = {
    async get(endpoint) {
        const token = localStorage.getItem('token');
        return request(endpoint, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
    },

    async post(endpoint, data) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json'
        };
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return request(endpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify(data)
        });
    },

    async patch(endpoint, data = {}) {
        const token = localStorage.getItem('token');
        return request(endpoint, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
    },

    async put(endpoint, data = {}) {
        const token = localStorage.getItem('token');
        return request(endpoint, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
    },

    async delete(endpoint) {
        const token = localStorage.getItem('token');
        return request(endpoint, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }
};
