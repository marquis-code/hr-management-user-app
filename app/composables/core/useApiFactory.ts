import { authFactory } from '../../api_factory/modules/auth'
import { employeesFactory } from '../../api_factory/modules/employees'
import { adminFactory } from '../../api_factory/modules/admin'
import { leaveFactory } from '../../api_factory/modules/leave'
import { payrollFactory } from '../../api_factory/modules/payroll'
import { onboardingFactory } from '../../api_factory/modules/onboarding'
import { notificationFactory } from '../../api_factory/modules/notifications'
import { recruitmentFactory } from '../../api_factory/modules/recruitment'
import { inductionFactory } from '../../api_factory/modules/induction'

export const useApiFactory = () => {
  const { $api } = useNuxtApp()
  
  return {
    auth: authFactory($api),
    employees: employeesFactory($api),
    admin: adminFactory($api),
    leave: leaveFactory($api),
    payroll: payrollFactory($api),
    onboarding: onboardingFactory($api),
    notifications: notificationFactory($api),
    recruitment: recruitmentFactory($api),
    induction: inductionFactory($api)
  }
}
