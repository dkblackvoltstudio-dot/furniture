import { IUser } from '../models/User';

declare global {
  namespace Express {
    interface Request {
      user?: IUser | null; // This allows us to use req.user in our middleware
    }
  }
}
