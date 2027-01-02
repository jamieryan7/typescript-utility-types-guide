interface User { id: number; name: string; password: string; }

type PublicUser = Omit<User, 'password'>;
type Credentials = Pick<User, 'name' | 'password'>;
