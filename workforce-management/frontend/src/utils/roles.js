export const adminRoles = ['SUPER_ADMIN', 'HR_ADMIN', 'ADMIN']
export const leadershipRoles = ['SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN']

export const isAdminRole = (role) => adminRoles.includes(role)
export const isLeadershipRole = (role) => leadershipRoles.includes(role)

export const roleLabel = (role) => {
  const labels = {
    SUPER_ADMIN: 'Super Admin',
    HR_ADMIN: 'HR Admin',
    MANAGER: 'Manager',
    EMPLOYEE: 'Employee',
    ADMIN: 'Admin',
  }
  return labels[role] || role || 'User'
}
