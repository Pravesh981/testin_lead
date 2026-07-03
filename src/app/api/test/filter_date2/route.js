import clientPromise from "@/app/lib/mongodb";
import { parseLead } from "@/app/lib/parseLead";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const leadid = searchParams.get("lead_id");

    if (!leadid) {
      return Response.json(
        {
          error: true,
          message: "leadid is required",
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

    for (const doc of docs) {
      const lead = parseLead(doc.complainDetails);

      if (!lead) continue;

      if (lead.lead_id === leadid) {
        return Response.json({
          error: false,
          complainDetails: lead,
        });
      }
    }

    return Response.json(
      {
        error: true,
        message: "Lead not found",
      },
      { status: 404 }
    );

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