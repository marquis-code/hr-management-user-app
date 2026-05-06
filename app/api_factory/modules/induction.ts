export const inductionFactory = (api: any) => ({
    // Admin Endpoints
    createProgram: (data: any) => {
        return api.post('/induction/programs', data)
    },

    getPrograms: () => {
        return api.get('/induction/programs')
    },

    getProgramDetails: (id: string) => {
        return api.get(`/induction/programs/${id}`)
    },

    updateProgram: (id: string, data: any) => {
        return api.patch(`/induction/programs/${id}`, data)
    },

    publishProgram: (id: string) => {
        return api.patch(`/induction/programs/${id}/publish`)
    },

    deleteProgram: (id: string) => {
        return api.delete(`/induction/programs/${id}`)
    },

    // Module management
    addModule: (programId: string, data: any) => {
        return api.post(`/induction/programs/${programId}/modules`, data)
    },

    deleteModule: (id: string) => {
        return api.delete(`/induction/modules/${id}`)
    },

    // Lesson management
    addLesson: (moduleId: string, data: any) => {
        return api.post(`/induction/modules/${moduleId}/lessons`, data)
    },

    deleteLesson: (id: string) => {
        return api.delete(`/induction/lessons/${id}`)
    },

    // Question management
    addQuestion: (moduleId: string, data: any) => {
        return api.post(`/induction/modules/${moduleId}/questions`, data)
    },

    deleteQuestion: (id: string) => {
        return api.delete(`/induction/questions/${id}`)
    },

    // Enrollment
    enrollEmployee: (data: { employeeId: string; programId: string }) => {
        return api.post('/induction/enroll', data)
    },

    getDashboard: () => {
        return api.get('/induction/dashboard')
    },

    // Employee Endpoints
    getMyInduction: () => {
        return api.get('/induction/my-induction')
    },

    markWatched: (data: { lessonId: string }) => {
        return api.post('/induction/mark-watched', data)
    },

    submitAssessment: (data: { moduleId: string; answers: number[] }) => {
        return api.post('/induction/submit-assessment', data)
    }
})
