import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    headers: {
        'Content-Type': 'application/json',
    },
})

axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => Promise.reject(error)
);

// Example: Simple GET request to fetch all users
export const getUsers = async () => {
    try {
        const data = await axiosClient.get('/users');
        return data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

// Example: GET request to fetch a single user by ID
export const getUserById = async (id: number) => {
    try {
        const data = await axiosClient.get(`/users/${id}`);
        return data;
    } catch (error) {
        console.error(`Error fetching user ${id}:`, error);
        throw error;
    }
};

// Example: GET request to fetch posts
export const getPosts = async () => {
    try {
        const data = await axiosClient.get('/posts');
        return data;
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw error;
    }
};

// Example: GET request to fetch user emails
export const getUserEmails = async () => {
    try {
        const users: any = await axiosClient.get('/users');
        return users.map((user: any) => ({
            id: user.id,
            name: user.name,
            email: user.email
        }));
    } catch (error) {
        console.error('Error fetching user emails:', error);
        throw error;
    }
};

export default axiosClient;
