import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getCampaigns, getStories, createVolunteer, createDonation } from "./db";
import { z } from "zod";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  campaigns: router({
    list: publicProcedure.query(async () => {
      return getCampaigns();
    }),
  }),

  stories: router({
    list: publicProcedure.query(async () => {
      return getStories();
    }),
  }),

  volunteers: router({
    register: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          phone: z.string().optional(),
          skills: z.string().optional(),
          availability: z.string().optional(),
          interests: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ input }) => {
        return createVolunteer({
          name: input.name,
          email: input.email,
          phone: input.phone,
          skills: input.skills,
          availability: input.availability,
          interests: input.interests ? JSON.stringify(input.interests) : undefined,
        });
      }),
  }),

  donations: router({
    create: publicProcedure
      .input(
        z.object({
          amount: z.string(),
          email: z.string().email(),
          isRecurring: z.enum(["yes", "no"]),
          isAnonymous: z.enum(["yes", "no"]),
        })
      )
      .mutation(async ({ input }) => {
        return createDonation({
          amount: input.amount as any,
          email: input.email,
          isRecurring: input.isRecurring,
          isAnonymous: input.isAnonymous,
          status: "pending",
        });
      }),
  }),
});

export type AppRouter = typeof appRouter;
