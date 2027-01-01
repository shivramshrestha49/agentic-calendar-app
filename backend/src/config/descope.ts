import DescopeClinet from '@descope/node-sdk'

const projectId = process.env.DESCOPE_PROJECT_ID
const managementKey = process.env.DESCOPE_MANAGMENT_KEY

if(!projectId) {
    console.log("DESCOPE_PROJECT_ID is not being Setup");
}

export const descopeClient  = DescopeClinet({
    projectId: projectId ?? "",
    managementKey: managementKey
})