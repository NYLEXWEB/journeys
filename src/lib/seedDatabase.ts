import { HeroSlideModel } from "@/models/HeroSlide";
import { DestinationModel } from "@/models/Destination";
import { ExperienceModel } from "@/models/Experience";
import { JourneyModel } from "@/models/Journey";
import { ReviewModel } from "@/models/Review";
import { ContactInfoModel } from "@/models/ContactInfo";
import { FooterContentModel } from "@/models/FooterContent";
import { ServiceModel } from "@/models/Service";
import { JournalModel } from "@/models/Journal";
import { FAQModel } from "@/models/FAQ";
import { AboutModel } from "@/models/About";
import { PolicyModel } from "@/models/Policy";
import { INITIAL_POLICIES } from "@/data/policies";
import {
  INITIAL_HERO_SLIDES,
  INITIAL_DESTINATIONS,
  INITIAL_EXPERIENCES,
  INITIAL_JOURNEYS,
  INITIAL_REVIEWS,
  INITIAL_CONTACT_INFO,
  INITIAL_FOOTER_CONTENT,
  INITIAL_SERVICES,
  INITIAL_JOURNAL,
  INITIAL_FAQS,
  INITIAL_ABOUT,
} from "./seedData";

import { sanitizeContactDocument } from "./businessConfig";

let hasCheckedSeed = false;

export async function seedInitialDataIfEmpty(): Promise<void> {
  if (hasCheckedSeed) return;

  try {
    const [destCount, policyCount] = await Promise.all([
      DestinationModel.estimatedDocumentCount(),
      PolicyModel.estimatedDocumentCount(),
    ]);

    if (policyCount === 0) {
      await PolicyModel.insertMany(INITIAL_POLICIES).catch(() => {});
    }

    if (destCount > 0) {
      const existingContact = await ContactInfoModel.findOne().catch(() => null);
      if (existingContact) {
        const sanitized = sanitizeContactDocument(existingContact.toObject());
        if (
          sanitized.whatsappNumber !== existingContact.whatsappNumber ||
          sanitized.phoneNumber !== existingContact.phoneNumber ||
          sanitized.phoneDisplay !== existingContact.phoneDisplay ||
          sanitized.whatsappMessage !== existingContact.whatsappMessage
        ) {
          existingContact.whatsappNumber = sanitized.whatsappNumber;
          existingContact.phoneNumber = sanitized.phoneNumber;
          existingContact.phoneDisplay = sanitized.phoneDisplay;
          existingContact.whatsappMessage = sanitized.whatsappMessage;
          await existingContact.save().catch(() => {});
        }
      }
      hasCheckedSeed = true;
      return;
    }

    const tasks: Promise<any>[] = [
      DestinationModel.insertMany(INITIAL_DESTINATIONS),
      HeroSlideModel.insertMany(INITIAL_HERO_SLIDES),
      ExperienceModel.insertMany(INITIAL_EXPERIENCES),
      JourneyModel.insertMany(INITIAL_JOURNEYS),
      ContactInfoModel.create(INITIAL_CONTACT_INFO),
      FooterContentModel.create(INITIAL_FOOTER_CONTENT),
      ServiceModel.insertMany(INITIAL_SERVICES),
      JournalModel.insertMany(INITIAL_JOURNAL),
      FAQModel.insertMany(INITIAL_FAQS),
      AboutModel.create(INITIAL_ABOUT),
    ];

    if (INITIAL_REVIEWS.length > 0) {
      tasks.push(ReviewModel.insertMany(INITIAL_REVIEWS));
    }

    await Promise.all(tasks);
    hasCheckedSeed = true;
    console.log("[Seed] Initial collections seeded successfully in parallel.");
  } catch (err) {
    console.warn("Initial data seed check warning:", err);
  }
}
