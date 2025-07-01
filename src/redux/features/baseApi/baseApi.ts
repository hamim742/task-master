import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8000/api',
  }),
  tagTypes: ['task', 'user'],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: (params) => {
        const queryString = new URLSearchParams(params).toString();
        return `/tasks?${queryString}`;
      },
      providesTags: ['task'],
    }),
    getSingleTasks: builder.query({
      query: (id) => `/tasks/${id}`,
    }),
    createTask: builder.mutation({
      query: (taskData) => ({
        url: '/tasks',
        method: 'POST',
        body: taskData,
      }),
      invalidatesTags: ['task'],
    }),
    updateTask: builder.mutation({
      query: (taskData) => ({
        url: `/tasks/${taskData._id}`,
        method: 'PATCH',
        body: taskData,
      }),
      invalidatesTags: ['task'],
    }),
    deleteTask: builder.mutation({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['task'],
    }),
    updateCompletedTask: builder.mutation({
      query: (task) => ({
        url: `/update-completed-tasks/${task._id}`,
        method: 'PATCH',
        body: task,
      }),
      invalidatesTags: ['task'],
    }),
    getAllUsers: builder.query({
      query: () => '/users',
      providesTags: ['user'],
    }),
    createUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user,
      }),
      invalidatesTags: ['user'],
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['user'],
    }),
     getSingleUser: builder.query({
      query: (userId) => ({
        url: `/users/${userId}`,
        method: 'GET',
      }),

    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetSingleTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useCreateUserMutation,
  useGetAllUsersQuery,
  useDeleteUserMutation,
  useUpdateCompletedTaskMutation,
  useGetSingleUserQuery
} = baseApi;
