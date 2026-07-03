import clientPromise from "@/app/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;

    const db = client.db(process.env.DB_NAME);

    const collections = await db.listCollections().toArray();

    return Response.json({
      success: true,
      database: process.env.DB_NAME,
      collections,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}