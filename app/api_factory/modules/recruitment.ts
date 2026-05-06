export const recruitmentFactory = (api: any) => ({
    getPipeline: () => {
        return api.get('/recruitment/pipeline')
    },

    updateApplicationStage: (id: string, stage: string) => {
        return api.patch(`/recruitment/applications/${id}/stage`, { stage })
    },

    addCandidate: (data: any) => {
        return api.post('/recruitment/candidates', data)
    },

    getRequisitions: () => {
        return api.get('/recruitment/requisitions')
    },

    createRequisition: (data: any) => {
        return api.post('/recruitment/requisitions', data)
    },

    getPostings: () => {
        return api.get('/recruitment/postings')
    }
})
