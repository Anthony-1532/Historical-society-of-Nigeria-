import { pgTable, pgEnum, uuid, varchar, text, integer, boolean, timestamp, jsonb, uniqueIndex, index } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
};

export const paymentStatus = pgEnum("payment_status", ["pending", "successful", "failed", "refunded"]);
export const purposeEnum = pgEnum("payment_purpose", ["membership", "event", "donation"]);
export const applicationStatus = pgEnum("application_status", ["pending", "awaiting_payment", "paid", "approved", "rejected"]);
export const registrationStatus = pgEnum("registration_status", ["pending", "confirmed", "cancelled"]);
export const donationStatus = pgEnum("donation_status", ["pending", "completed", "refunded"]);

export const people = pgTable("people", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  ...timestamps,
}, (t) => [index("people_email_idx").on(t.email)]);

export const membershipCategories = pgTable("membership_categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  isActive: boolean("is_active").default(true).notNull(),
  ...timestamps,
});

export const membershipFeeVersions = pgTable("membership_fee_versions", {
  id: uuid("id").defaultRandom().primaryKey(),
  categoryId: uuid("category_id").references(() => membershipCategories.id).notNull(),
  amountKobo: integer("amount_kobo").notNull(),
  effectiveFrom: timestamp("effective_from", { withTimezone: true }).defaultNow().notNull(),
  effectiveTo: timestamp("effective_to", { withTimezone: true }),
  createdBy: varchar("created_by", { length: 254 }).notNull(),
  ...timestamps,
}, (t) => [index("membership_fee_category_idx").on(t.categoryId, t.effectiveFrom)]);

export const membershipApplications = pgTable("membership_applications", {
  id: uuid("id").defaultRandom().primaryKey(),
  personId: uuid("person_id").references(() => people.id).notNull(),
  categoryId: uuid("category_id").references(() => membershipCategories.id).notNull(),
  feeVersionId: uuid("fee_version_id").references(() => membershipFeeVersions.id).notNull(),
  amountKobo: integer("amount_kobo").notNull(),
  status: applicationStatus("status").default("awaiting_payment").notNull(),
  ...timestamps,
});

export const memberships = pgTable("memberships", {
  id: uuid("id").defaultRandom().primaryKey(),
  personId: uuid("person_id").references(() => people.id).notNull(),
  applicationId: uuid("application_id").references(() => membershipApplications.id).notNull().unique(),
  startsAt: timestamp("starts_at", { withTimezone: true }).defaultNow().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  status: varchar("status", { length: 30 }).default("active").notNull(),
  ...timestamps,
});

export const events = pgTable("events", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }),
  registrationClosesAt: timestamp("registration_closes_at", { withTimezone: true }),
  capacity: integer("capacity"),
  status: varchar("status", { length: 24 }).default("draft").notNull(),
  ...timestamps,
});

export const eventTicketTypes = pgTable("event_ticket_types", {
  id: uuid("id").defaultRandom().primaryKey(),
  eventId: uuid("event_id").references(() => events.id).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  priceKobo: integer("price_kobo").notNull(),
  capacity: integer("capacity"),
  isActive: boolean("is_active").default(true).notNull(),
  ...timestamps,
});

export const eventRegistrations = pgTable("event_registrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  eventId: uuid("event_id").references(() => events.id).notNull(),
  ticketTypeId: uuid("ticket_type_id").references(() => eventTicketTypes.id).notNull(),
  personId: uuid("person_id").references(() => people.id).notNull(),
  amountKobo: integer("amount_kobo").notNull(),
  status: registrationStatus("status").default("pending").notNull(),
  ...timestamps,
});

export const donationPresets = pgTable("donation_presets", {
  id: uuid("id").defaultRandom().primaryKey(),
  label: varchar("label", { length: 80 }).notNull(),
  amountKobo: integer("amount_kobo").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  displayOrder: integer("display_order").default(0).notNull(),
  ...timestamps,
});

export const donations = pgTable("donations", {
  id: uuid("id").defaultRandom().primaryKey(),
  personId: uuid("person_id").references(() => people.id),
  amountKobo: integer("amount_kobo").notNull(),
  isAnonymous: boolean("is_anonymous").default(false).notNull(),
  message: varchar("message", { length: 500 }),
  status: donationStatus("status").default("pending").notNull(),
  ...timestamps,
});

export const payments = pgTable("payments", {
  id: uuid("id").defaultRandom().primaryKey(),
  reference: varchar("reference", { length: 100 }).notNull().unique(),
  purpose: purposeEnum("purpose").notNull(),
  resourceId: uuid("resource_id").notNull(),
  amountKobo: integer("amount_kobo").notNull(),
  currency: varchar("currency", { length: 3 }).default("NGN").notNull(),
  status: paymentStatus("status").default("pending").notNull(),
  paidAt: timestamp("paid_at", { withTimezone: true }),
  ...timestamps,
}, (t) => [index("payments_resource_idx").on(t.purpose, t.resourceId)]);

export const paymentAttempts = pgTable("payment_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  paymentId: uuid("payment_id").references(() => payments.id).notNull(),
  providerReference: varchar("provider_reference", { length: 100 }).notNull().unique(),
  providerTransactionId: varchar("provider_transaction_id", { length: 100 }),
  checkoutUrl: text("checkout_url"),
  status: varchar("status", { length: 24 }).default("initialized").notNull(),
  ...timestamps,
});

export const paymentWebhookEvents = pgTable("payment_webhook_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  providerEventId: varchar("provider_event_id", { length: 160 }).notNull().unique(),
  eventType: varchar("event_type", { length: 100 }).notNull(),
  payload: jsonb("payload").notNull(),
  processedAt: timestamp("processed_at", { withTimezone: true }),
  ...timestamps,
});

export const emailOutbox = pgTable("email_outbox", {
  id: uuid("id").defaultRandom().primaryKey(),
  recipient: varchar("recipient", { length: 254 }).notNull(),
  template: varchar("template", { length: 80 }).notNull(),
  payload: jsonb("payload").notNull(),
  status: varchar("status", { length: 20 }).default("pending").notNull(),
  attempts: integer("attempts").default(0).notNull(),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  ...timestamps,
});

export const adminAuditLogs = pgTable("admin_audit_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  adminId: varchar("admin_id", { length: 254 }).notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entity_type", { length: 80 }).notNull(),
  entityId: uuid("entity_id"),
  metadata: jsonb("metadata"),
  ...timestamps,
});
