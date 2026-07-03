import clientPromise from "@/app/lib/mongodb";
import { parseLead } from "@/app/lib/parseLead";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const from = searchParams.get("from");
    const to = searchParams.get("to");

    if (!from || !to) {
      return Response.json(
        {
          error: true,
          message: "from and to are required",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);

    const docs = await db
      .collection(process.env.COLLECTION_NAME)
      .find({})
      .toArray();

    const complainDetails = [];

    for (const doc of docs) {
      const lead = parseLead(doc.complainDetails);

      if (!lead) continue;

      if (
        lead.lead_add_date >= from &&
        lead.lead_add_date <= to
      ) {
        complainDetails.push({
          lead_id: lead.lead_id,
        });
      }
    }

    return Response.json({
      error: false,
      complainDetails,
    });

  } catch (err) {
    return Response.json(
      {
        error: true,
        message: err.message,
      },
      { status: 500 }
    );
  }
}