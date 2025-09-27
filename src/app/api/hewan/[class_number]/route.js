import { NextResponse } from 'next/server';
import { getConnection } from '../../../../../lib/connectDb';

export async function GET(request, { params }) {
    const { class_number } = await params;
    try {
        const db = getConnection();
        // Query yang benar
        const rows = db.prepare('SELECT * FROM class WHERE Class_Number = ?').all(class_number);
        return NextResponse.json(rows, { status: 200 });
    } catch (err) {
        console.error('DB Error:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}