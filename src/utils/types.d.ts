export interface User {
    avatar: string,
    name: string;
}

export interface Stats {
    followers: number,
    following: number;
}

export interface ShmitterContextValue {
    user: User;
    stats: Stats;
    changeAvatar: (url: string | null) => void;
    changeName: (name: string | null) => void;
    changeFollowers: (follValue: number) => void;
    changeFollowing: (follValue: number) => void;
}