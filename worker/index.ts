// Must be the first import: vinext captures the global fetch when it loads.
import "./user-agent";
import handler from "vinext/server/fetch-handler";

interface CronEnv {
  CRON_SECRET?: string;
}

const CRON_PATH = "/api/cron/forward-responses";
const CRON_ORIGIN = "https://richfieldgroup.com.vn";

export default {
  ...handler,
  // Cron trigger for the response-forwarding job; it runs the route in-process
  // with the same bearer check an external scheduler would have to pass.
  async scheduled(_controller: ScheduledController, env: CronEnv, ctx: ExecutionContext) {
    if (!env.CRON_SECRET) {
      console.warn("[richfield:cron] CRON_SECRET is not set; skipping forward-responses");
      return;
    }

    const response = await handler.fetch(
      new Request(`${CRON_ORIGIN}${CRON_PATH}`, {
        headers: { authorization: `Bearer ${env.CRON_SECRET}` },
      }),
      env,
      ctx,
    );

    if (!response.ok) {
      console.error(`[richfield:cron] forward-responses failed with status ${response.status}`);
    }
  },
} satisfies ExportedHandler<CronEnv>;
