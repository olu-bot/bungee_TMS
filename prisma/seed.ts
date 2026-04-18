import "../lib/ensure-env";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { AuditActions, InvoiceStatuses, LoadStatuses, PayStubStatuses, UserRoles } from "../lib/tms-enums";

const prisma = new PrismaClient();

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.payItem.deleteMany();
  await prisma.payStub.deleteMany();
  await prisma.invoiceLineItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.load.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.carrier.deleteMany();
  await prisma.driver.deleteMany();
  await prisma.asset.deleteMany();
  await prisma.organizationSettings.deleteMany();
  await prisma.organization.deleteMany();

  const passwordHash = await bcrypt.hash("Demo123!", 10);

  const org = await prisma.organization.create({
    data: {
      name: "Bungee Logistics Demo",
      settings: {
        create: {
          timezone: "America/Chicago",
          integrations: JSON.stringify({ eld: "placeholder", accounting: "placeholder" }),
        },
      },
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: "admin@bungeeconnect.demo",
      name: "Alex Morgan",
      role: UserRoles.ADMIN,
      passwordHash,
      organizationId: org.id,
    },
  });

  await prisma.user.createMany({
    data: [
      {
        email: "dispatcher@bungeeconnect.demo",
        name: "Jordan Lee",
        role: UserRoles.DISPATCHER,
        passwordHash,
        organizationId: org.id,
      },
      {
        email: "billing@bungeeconnect.demo",
        name: "Sam Rivera",
        role: UserRoles.BILLING,
        passwordHash,
        organizationId: org.id,
      },
      {
        email: "driver-mgr@bungeeconnect.demo",
        name: "Casey Brooks",
        role: UserRoles.DRIVER_MANAGER,
        passwordHash,
        organizationId: org.id,
      },
      {
        email: "readonly@bungeeconnect.demo",
        name: "Taylor Kim",
        role: UserRoles.READ_ONLY,
        passwordHash,
        organizationId: org.id,
      },
    ],
  });

  const customerA = await prisma.customer.create({
    data: {
      name: "Northwind Foods",
      email: "ops@northwindfoods.demo",
      phone: "+1-555-0100",
      city: "Minneapolis",
      state: "MN",
      organizationId: org.id,
    },
  });

  const customerB = await prisma.customer.create({
    data: {
      name: "Lakeside Retail Co",
      email: "logistics@lakeside.demo",
      phone: "+1-555-0101",
      city: "Milwaukee",
      state: "WI",
      organizationId: org.id,
    },
  });

  await prisma.carrier.createMany({
    data: [
      { name: "Great Plains Transport", mcNumber: "MC-884210", organizationId: org.id },
      { name: "Heartland Carriers", mcNumber: "MC-991044", organizationId: org.id },
    ],
  });

  const driver1 = await prisma.driver.create({
    data: { name: "Chris Dalton", phone: "+1-555-2001", licenseNumber: "DL-MN-44102", organizationId: org.id },
  });
  const driver2 = await prisma.driver.create({
    data: { name: "Morgan Patel", phone: "+1-555-2002", licenseNumber: "DL-WI-88231", organizationId: org.id },
  });

  const asset1 = await prisma.asset.create({
    data: { unitNumber: "BC-1042", type: "Dry Van", vin: "1HGBH41JXMN109186", organizationId: org.id },
  });
  const asset2 = await prisma.asset.create({
    data: { unitNumber: "BC-2209", type: "Reefer", vin: "2C3CCAAG3GH123456", organizationId: org.id },
  });

  const now = new Date();
  const loadBatch = await prisma.load.createMany({
    data: [
      {
        referenceNo: "LD-240001",
        status: LoadStatuses.IN_TRANSIT,
        pickupCity: "Chicago",
        deliveryCity: "Indianapolis",
        pickupDate: new Date(now.getTime() - 86400000 * 2),
        deliveryDate: new Date(now.getTime() + 86400000),
        amount: 2850,
        organizationId: org.id,
        customerId: customerA.id,
        driverId: driver1.id,
        assetId: asset1.id,
      },
      {
        referenceNo: "LD-240002",
        status: LoadStatuses.PLANNING,
        pickupCity: "Madison",
        deliveryCity: "Des Moines",
        pickupDate: new Date(now.getTime() + 86400000),
        deliveryDate: new Date(now.getTime() + 86400000 * 3),
        amount: 3125.5,
        organizationId: org.id,
        customerId: customerB.id,
      },
      {
        referenceNo: "LD-240003",
        status: LoadStatuses.DELIVERED,
        pickupCity: "St. Paul",
        deliveryCity: "Kansas City",
        pickupDate: new Date(now.getTime() - 86400000 * 5),
        deliveryDate: new Date(now.getTime() - 86400000),
        amount: 4100,
        organizationId: org.id,
        customerId: customerA.id,
        driverId: driver2.id,
        assetId: asset2.id,
      },
    ],
  });

  const invoice = await prisma.invoice.create({
    data: {
      number: "INV-240089",
      status: InvoiceStatuses.SENT,
      issueDate: new Date(now.getTime() - 86400000 * 3),
      dueDate: new Date(now.getTime() + 86400000 * 17),
      subtotal: 4100,
      tax: 0,
      total: 4100,
      organizationId: org.id,
      customerId: customerA.id,
    },
  });

  const delivered = await prisma.load.findFirst({ where: { referenceNo: "LD-240003" } });
  if (delivered) {
    await prisma.invoiceLineItem.create({
      data: {
        description: `Line haul — ${delivered.referenceNo}`,
        quantity: 1,
        unitPrice: 4100,
        amount: 4100,
        invoiceId: invoice.id,
        loadId: delivered.id,
      },
    });
  }

  const stub = await prisma.payStub.create({
    data: {
      periodStart: new Date(now.getFullYear(), now.getMonth() - 1, 1),
      periodEnd: new Date(now.getFullYear(), now.getMonth(), 0),
      status: PayStubStatuses.APPROVED,
      totalAmount: 1840,
      organizationId: org.id,
    },
  });

  await prisma.payItem.create({
    data: {
      description: "Mileage + detention",
      miles: 1180,
      rate: 0.62,
      amount: 1840,
      payStubId: stub.id,
      driverId: driver1.id,
    },
  });

  await prisma.auditLog.createMany({
    data: [
      {
        action: AuditActions.LOGIN,
        entityType: "User",
        entityId: admin.id,
        summary: "User signed in",
        organizationId: org.id,
        actorUserId: admin.id,
      },
      {
        action: AuditActions.STATUS_CHANGE,
        entityType: "Load",
        summary: "Load LD-240001 marked IN_TRANSIT",
        organizationId: org.id,
        actorUserId: admin.id,
      },
    ],
  });

  console.log("Seed complete:", { org: org.name, loadsCreated: loadBatch.count, users: 5, demoPassword: "Demo123!" });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
