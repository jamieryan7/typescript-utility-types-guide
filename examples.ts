interface User { id: number; name: string; email: string; }

type PartialUser = Partial<User>;
type UserName = Pick<User, 'name'>;
type UserRecord = Record<string, User>;
