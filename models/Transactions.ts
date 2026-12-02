
import mongoose, { Model, Schema } from "mongoose";

export const TRANSACTION_STATUSES = [
    "COMPLETED",
    "PENDING",
    "FAILED",
] as const;

interface ITransactions {
    reference: string;
    customerName: string;
    amount: number;
    status: (typeof TRANSACTION_STATUSES)[number];
}

const transactionsSchema = new Schema<ITransactions>(
    {
        reference: {
            type: String,
            required: true,
            unique: true,
        },
        customerName: {
            type: String,
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            required: true,
            enum: {
                values: TRANSACTION_STATUSES,
                message: "Status must be COMPLETED, PENDING, or FAILED",
            },
        },
    },
    {
        timestamps: true,
    }
);

const Transactions: Model<ITransactions> =
    mongoose.models.Transactions ||
    mongoose.model<ITransactions>("Transactions", transactionsSchema);

export default Transactions;
