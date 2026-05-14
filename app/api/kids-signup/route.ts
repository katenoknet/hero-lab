import { NextResponse } from "next/server";

type KidsSignupPayload = {
  parentName?: string;
  phone?: string;
  messenger?: string;
  childName?: string;
  childAge?: string;
  format?: string;
  comment?: string;
};

const requiredGoogleSheetsEnv = [
  "GOOGLE_SHEETS_SPREADSHEET_ID",
  "GOOGLE_SHEETS_CLIENT_EMAIL",
  "GOOGLE_SHEETS_PRIVATE_KEY",
  "GOOGLE_SHEETS_SHEET_NAME"
] as const;

export async function POST(request: Request) {
  const data = (await request.json()) as KidsSignupPayload;

  const missingEnv = requiredGoogleSheetsEnv.filter((key) => !process.env[key]);

  if (missingEnv.length > 0) {
    console.warn("Kids signup was not saved. Google Sheets is not configured.", {
      missingEnv,
      data
    });

    return NextResponse.json(
      {
        ok: false,
        error: "Google Sheets integration is not configured. Submission was not saved.",
        missingEnv
      },
      { status: 501 }
    );
  }

  // TODO: Install and configure Google Sheets integration.
  // Required environment variables:
  // - GOOGLE_SHEETS_SPREADSHEET_ID: target spreadsheet id.
  // - GOOGLE_SHEETS_SHEET_NAME: target sheet/tab name, for example "Kids Signups".
  // - GOOGLE_SHEETS_CLIENT_EMAIL: Google service account client_email.
  // - GOOGLE_SHEETS_PRIVATE_KEY: Google service account private_key.
  //
  // TODO: Append a row with:
  // timestamp, parentName, phone, messenger, childName, childAge, format, comment.
  // Recommended implementation:
  // 1. Add the `googleapis` package.
  // 2. Create a JWT auth client from GOOGLE_SHEETS_CLIENT_EMAIL and GOOGLE_SHEETS_PRIVATE_KEY.
  // 3. Use sheets.spreadsheets.values.append with USER_ENTERED valueInputOption.

  console.warn("Kids signup received, but Google Sheets append is not implemented yet.", data);

  return NextResponse.json(
    {
      ok: false,
      error: "Google Sheets append is not implemented yet. Submission was not saved."
    },
    { status: 501 }
  );
}
