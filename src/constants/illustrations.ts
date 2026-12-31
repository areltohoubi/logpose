import type { ImageSourcePropType } from 'react-native';

// Vos images (PNG à fond transparent, originales ou sous licence).
// Clés : evenements, habitudes, Routine, Concentration, Personnel, Travail, Santé
export const illustrations: Partial<Record<string, ImageSourcePropType>> = {
  // evenements: require('../../assets/images/evenements.png'),
  // habitudes: require('../../assets/images/habitudes.png'),
  Routine: require("../../assets/images/images/routine.png"),
  // Concentration: require('../../assets/images/concentration.png'),
  Personnel: require("../../assets/images/images/personnel.png"),
  Travail: require("../../assets/images/images/travail.png"),
  Santé: require("../../assets/images/images/sante.png"),
  Luffy: require("../../assets/images/images/luffy.png"),
  Home_zoro: require("../../assets/images/images/home-zoro.png"),
};
