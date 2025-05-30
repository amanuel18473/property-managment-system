export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  RESET_PASSWORD: "/reset-password",
  PROFILE: "/profile",
  ADMIN: "/admin",
  BOOKING: "/booking",
  CART: "/cart",
  UNAUTHORIZED: "/unauthorized",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

export const PROTECTED_ROUTES: Record<
  RoutePath,
  {
    requireAuth: boolean;
    requireAdmin?: boolean;
    allowedRoles?: string[];
    requireGuest?: boolean;
  }
> = {
  [ROUTES.ADMIN]: {
    requireAuth: true,
    requireAdmin: true,
    allowedRoles: ["admin"],
  },
  [ROUTES.PROFILE]: {
    requireAuth: true,
  },
  [ROUTES.BOOKING]: {
    requireAuth: true,
  },
  [ROUTES.CART]: {
    requireAuth: true,
  },
  [ROUTES.HOME]: {
    requireAuth: false,
  },
  [ROUTES.LOGIN]: {
    requireAuth: false,
    requireGuest: true,
  },
  [ROUTES.REGISTER]: {
    requireAuth: false,
    requireGuest: true,
  },
  [ROUTES.RESET_PASSWORD]: {
    requireAuth: false,
    requireGuest: true,
  },
  [ROUTES.UNAUTHORIZED]: {
    requireAuth: false,
  },
};

export const PUBLIC_ROUTES: RoutePath[] = [ROUTES.HOME, ROUTES.UNAUTHORIZED];
