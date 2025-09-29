export class Luna
{
    private users: User[] = [];

    public purr(): void
    {
        console.log('purr baby');
    }
    // Fixed window rate limiter
    // Rate limiting API for user(is it allowed)
    // Make 5 calls within 1 minute
    // Start of the window first call that the user makes
    public isAllowed(userId: string): boolean
    {
        const now = new Date();
        let user: User = { id: userId, requests: 0, maxTime: undefined };
        const existingUser = this.users.find(x => x.id === userId);
        if (existingUser) user = existingUser;

        if (user.requests >= 5) return false;

        const currentTimeStamp = new Date(now.getTime());
        const maxTimeStamp = currentTimeStamp.setMinutes(currentTimeStamp.getMinutes() + 1);

        if (!user.requests || Number(user.requests) === 0) user.maxTime = new Date(maxTimeStamp);
        else if (user.maxTime && user.maxTime > currentTimeStamp) return false;

        user = {
            ...user,
            requests: (user.requests ?? 0) + 1
        };
        if (existingUser)
        {
            const index = this.users.findIndex(x => x.id === userId);
            this.users.splice(index, 0, user);

        }
        else this.users = [...this.users, user];

        return true;
    }
}


export interface User
{
    id: string;
    requests: number;
    maxTime: Date | undefined;
}
