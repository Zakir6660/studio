
'use client';

import { useAppData } from "@/app/(main)/_context/app-context";
import { FeatureFlag, UserTier } from "@/lib/types";

const tierMap: Record<UserTier, number> = {
  free: 0,
  pro: 1,
  premium: 2,
};

export function useFeatureFlags() {
  const { featureFlags, userTier } = useAppData();

  const isFeatureEnabled = (featureId: string): boolean => {
    const feature = featureFlags.find(ff => ff.id === featureId);
    if (!feature || !feature.enabled) {
      return false;
    }

    const userTierIndex = tierMap[userTier];
    const minimumTierIndex = Math.min(...feature.allowedTiers.map(tier => tierMap[tier]));
    
    return userTierIndex >= minimumTierIndex;
  };

  const getFeature = (featureId: string): (FeatureFlag & { isLocked: boolean }) | null => {
     const feature = featureFlags.find(ff => ff.id === featureId);
     if (!feature || !feature.enabled) {
         return null;
     }

     const userTierIndex = tierMap[userTier];
     const minimumTierIndex = Math.min(...feature.allowedTiers.map(tier => tierMap[tier]));
     const isLocked = userTierIndex < minimumTierIndex;

     return { ...feature, isLocked };
  }
  
  const getVisibleFeatures = (featureIds: string[]): (FeatureFlag & { isLocked: boolean })[] => {
    return featureIds.map(id => getFeature(id)).filter(f => f !== null) as (FeatureFlag & { isLocked: boolean })[];
  }

  return { isFeatureEnabled, getFeature, getVisibleFeatures };
}
