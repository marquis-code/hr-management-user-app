export const onboardingFactory = (api: any) => ({
    getOnboardingTasks: () => {
        return api.get('/onboarding/tasks')
    },

    completeTask: (taskId: string) => {
        return api.patch(`/onboarding/tasks/${taskId}/complete`)
    },

    getLearningModules: () => {
        return api.get('/onboarding/learning-modules')
    }
})
