export const JwtUtil = {
  generateToken(payload: any) {
    return 'mock-token';
  },
  verifyToken(token: string) {
    return { userId: 1 };
  }
};
