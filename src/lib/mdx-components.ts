/*
 * Components available inside every MDX file without importing them.
 * Add a component here to make it usable as <Name /> in content.
 */
import Figure from '../components/Figure.astro';
import Equation from '../components/Equation.astro';
import Note from '../components/Note.astro';
import ProjectGallery from '../components/ProjectGallery.astro';
import TechnicalCaption from '../components/TechnicalCaption.astro';
import PrimeExplorer from '../components/PrimeExplorer.astro';
import ArmSketch from '../components/ArmSketch.astro';

export const mdxComponents = {
  Figure,
  Equation,
  Note,
  ProjectGallery,
  TechnicalCaption,
  PrimeExplorer,
  ArmSketch,
};
