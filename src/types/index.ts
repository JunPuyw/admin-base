// src/types/index.ts
export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    phone?: string;
    points: number;
    cashback: number;
    status: 'active' | 'inactive' | 'blocked';
    createdAt: Date;
    lastLogin?: Date;
}

export interface Cashback {
    id: string;
    orderId: string;
    userId: string;
    userName: string;
    userEmail: string;
    platform: string;
    purchaseAmount: number;
    cashbackAmount: number;
    cashbackRate: number;
    status: 'pending' | 'confirmed' | 'paid' | 'failed';
    purchaseDate: Date;
    confirmationDate?: Date;
    paymentDate?: Date;
}

export interface Gift {
    id: string;
    name: string;
    description: string;
    category: string;
    pointsRequired: number;
    stock: number;
    redemptionCount: number;
    featured: boolean;
    status: 'active' | 'inactive' | 'out_of_stock';
    images: string[];
    shippingRequired: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface Platform {
    id: string;
    name: string;
    logo: string;
    description: string;
    cashbackRate: number;
    status: 'active' | 'inactive';
    featured: boolean;
    categories: string[];
    baseUrl: string;
}

export interface MenuItem {
    icon: React.ReactNode;
    label: string;
    path: string;
    submenu?: MenuItem[];
}


// src/types/task.ts

export interface Task {
    id: string;
    name: string;
    description: string;
    category: 'social' | 'content' | 'survey' | 'marketing' | 'other';

    instructions: string;
    relatedLinks: string[];

    maxParticipants: number;
    currentParticipants: number;
    startDate: string;
    endDate: string;
    userLimit: number;

    verificationType: 'link' | 'image' | 'text' | 'admin_url';
    verificationUrl?: string;
    verificationInstruction: string;

    rewardType: 'points' | 'money' | 'tokens';
    rewardAmount: number;
    rewardTime: 'immediately' | 'after_approval';

    status: 'draft' | 'active' | 'paused' | 'completed';

    totalCompletions: number;
    pendingApproval: number;
    rejected: number;

    createdAt: string;
    createdBy: string;
    updatedAt?: string;
    updatedBy?: string;
}

export interface TaskSubmission {
    id: string;
    taskId: string;
    userId: string;
    userName: string;
    userAvatar: string;
    submittedAt: string;
    status: 'pending' | 'approved' | 'rejected';
    proof: string;
    reason?: string;
    rewardGiven: boolean;
    reviewedAt?: string;
    reviewedBy?: string;
}

export interface TaskStats {
    totalTasks: number;
    activeTasks: number;
    draftTasks: number;
    completedTasks: number;
    totalCompletions: number;
    pendingSubmissions: number;
    totalRewards: number;
}

export interface TaskFormData {
    name: string;
    description: string;
    category: string;
    instructions: string;
    relatedLinks: string[];
    maxParticipants: number;
    startDate: string;
    endDate: string;
    userLimit: number;
    verificationType: string;
    verificationUrl?: string;
    verificationInstruction: string;
    rewardType: string;
    rewardAmount: number;
    rewardTime: string;
    status: string;
}

export interface TaskFilter {
    search?: string;
    category?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    rewardType?: string;
    sortBy?: 'name' | 'createdAt' | 'startDate' | 'rewardAmount';
    sortOrder?: 'asc' | 'desc';
}