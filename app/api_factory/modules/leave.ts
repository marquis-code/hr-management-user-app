export const leaveFactory = (api: any) => ({
    getLeaveBalances: () => {
        return api.get('/leave/balances')
    },

    getLeaveRequests: () => {
        return api.get('/leave/requests')
    },

    submitLeaveRequest: (payload: any) => {
        return api.post('/leave/requests', payload)
    },

    approveLeaveRequest: (id: string) => {
        return api.patch(`/leave/requests/${id}/action`, { status: 'APPROVED' })
    },

    rejectLeaveRequest: (id: string, reason: string) => {
        return api.patch(`/leave/requests/${id}/action`, { status: 'REJECTED', comment: reason })
    }
})
