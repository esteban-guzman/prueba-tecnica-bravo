export declare class ProfileController {
    getProfile(req: any): {
        id: any;
        email: any;
        country: any;
        roles: any;
    };
    verifyToken(req: any): {
        valid: boolean;
        user: {
            id: any;
            email: any;
            country: any;
            roles: any;
        };
    };
}
