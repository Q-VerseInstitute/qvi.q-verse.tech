declare module 'virtual:qvi-users' {
  interface QviUser {
    username: string;
    displayName: string;
    role: string;
    hash: string;
  }
  const users: QviUser[];
  export default users;
}
