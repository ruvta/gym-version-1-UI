export type AdminRecentMembersType = {
    name: string,
    joined: string,
    plan: string,
    status: string
}

export type AdminUpcomingClassesType = {
    name: string,
    time: string,
    trainer: string,
    booked: string
}

export type AdminRecentTransactionsType = {
    member: string,
    amount: string,
    plan: string,
    date: string
}
export type AdminMemberType = {
    id: number,
    name: string,
    email: string,
    phone: string,
    plan: string,
    status: string,
    joinDate: string,
    lastVisit: string,
    avatar: string
}

export type AdminClassesType = {
    id: string | number,
    name: string,
    trainer: string,
    day: string,
    time: string,
    duration: string,
    capacity: number,
    booked: number,
    room: string,
    type: string,
    level: string,
    description: string
}
export type AdminBlogPostsType = {
    id: string | number,

    title: string,
    excerpt: string,
    author: string,
    category: string,
    status: string,
    publishDate: string,
    views: string,
    image: string
}