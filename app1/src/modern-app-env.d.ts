/// <reference types='@modern-js/app-tools/types' />
/// <reference types='@modern-js/runtime/types' />
/// <reference types='@modern-js/runtime/types/router' />

declare module "host/store" {
  const UserContext: React.Context<{ name: string; age: number }>;
  export default UserContext;
}
