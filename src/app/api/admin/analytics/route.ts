import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return apiError('Unauthorized. Admin session required.', 401);
  }

  try {
    const [apptCountsRes, inqCountsRes, byServiceRes, trendRes] = await Promise.all([
      query<{
        total: string;
        pending: string;
        confirmed: string;
        completed: string;
        cancelled: string;
        no_show: string;
      }>(`
        SELECT
          COUNT(*)::text AS total,
          COUNT(*) FILTER (WHERE status = 'pending')::text AS pending,
          COUNT(*) FILTER (WHERE status = 'confirmed')::text AS confirmed,
          COUNT(*) FILTER (WHERE status = 'completed')::text AS completed,
          COUNT(*) FILTER (WHERE status = 'cancelled')::text AS cancelled,
          COUNT(*) FILTER (WHERE status = 'no_show')::text AS no_show
        FROM appointments
      `),
      query<{
        total: string;
        pending: string;
        contacted: string;
        converted: string;
        closed: string;
      }>(`
        SELECT
          COUNT(*)::text AS total,
          COUNT(*) FILTER (WHERE status IN ('new', 'contacted'))::text AS pending,
          COUNT(*) FILTER (WHERE status = 'contacted')::text AS contacted,
          COUNT(*) FILTER (WHERE status = 'converted')::text AS converted,
          COUNT(*) FILTER (WHERE status = 'closed')::text AS closed
        FROM inquiries
      `),
      query<{ service: string; count: string }>(`
        SELECT department_or_service AS service, COUNT(*)::text AS count
        FROM appointments
        GROUP BY department_or_service
        ORDER BY COUNT(*) DESC, department_or_service ASC
        LIMIT 12
      `),
      query<{ day: string; bookings: string; inquiries: string }>(`
        WITH days AS (
          SELECT generate_series(
            CURRENT_DATE - INTERVAL '13 days',
            CURRENT_DATE,
            INTERVAL '1 day'
          )::date AS day
        )
        SELECT
          d.day::text AS day,
          COALESCE(a.cnt, 0)::text AS bookings,
          COALESCE(i.cnt, 0)::text AS inquiries
        FROM days d
        LEFT JOIN (
          SELECT created_at::date AS day, COUNT(*) AS cnt
          FROM appointments
          WHERE created_at >= CURRENT_DATE - INTERVAL '13 days'
          GROUP BY 1
        ) a ON a.day = d.day
        LEFT JOIN (
          SELECT created_at::date AS day, COUNT(*) AS cnt
          FROM inquiries
          WHERE created_at >= CURRENT_DATE - INTERVAL '13 days'
          GROUP BY 1
        ) i ON i.day = d.day
        ORDER BY d.day ASC
      `),
    ]);

    const a = apptCountsRes.rows[0];
    const i = inqCountsRes.rows[0];

    const totalBookings = Number.parseInt(a?.total || '0', 10);
    const pendingBookings = Number.parseInt(a?.pending || '0', 10);
    const confirmedBookings = Number.parseInt(a?.confirmed || '0', 10);
    const completedVisits = Number.parseInt(a?.completed || '0', 10);
    const cancelledBookings = Number.parseInt(a?.cancelled || '0', 10);
    const noShowBookings = Number.parseInt(a?.no_show || '0', 10);

    const totalInquiries = Number.parseInt(i?.total || '0', 10);
    const pendingInquiries = Number.parseInt(i?.pending || '0', 10);
    const convertedInquiries = Number.parseInt(i?.converted || '0', 10);

    const bookingCompletionRate =
      totalBookings > 0 ? Number(((completedVisits / totalBookings) * 100).toFixed(1)) : 0;
    const inquiryConversionRate =
      totalInquiries > 0 ? Number(((convertedInquiries / totalInquiries) * 100).toFixed(1)) : 0;

    return apiSuccess(
      {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        completedVisits,
        cancelledBookings,
        noShowBookings,
        totalInquiries,
        pendingInquiries,
        convertedInquiries,
        bookingCompletionRate,
        inquiryConversionRate,
        conversionRate: inquiryConversionRate,
        formulas: {
          bookingCompletionRate: 'completedVisits / totalBookings * 100',
          inquiryConversionRate: 'convertedInquiries / totalInquiries * 100',
        },
        bookingsByService: byServiceRes.rows.map((r) => ({
          service: r.service,
          count: Number.parseInt(r.count, 10),
        })),
        dailyTrend: trendRes.rows.map((r) => ({
          day: r.day,
          bookings: Number.parseInt(r.bookings, 10),
          inquiries: Number.parseInt(r.inquiries, 10),
        })),
      },
      200
    );
  } catch (err) {
    return handleDatabaseError(err);
  }
}
