import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '@shared/ui/header.component';
import { HeroComponent } from '@features/landing/sections/hero.component';
import { FlowComponent } from '@features/landing/sections/flow.component';
import { SolutionComponent } from '@features/landing/sections/solution.component';
import { HowItWorksComponent } from '@features/landing/sections/how-it-works.component';
import { DemoComponent } from '@features/landing/sections/demo.component';
import { VideoPromoComponent } from '@features/landing/sections/video-promo.component';
import { BenefitsComponent } from '@features/landing/sections/benefits.component';
import { UseCasesComponent } from '@features/landing/sections/use-cases.component';
import { PricingComponent } from '@features/landing/sections/pricing.component';
import { SocialProofComponent } from '@features/landing/sections/social-proof.component';
import { FaqComponent } from '@features/landing/sections/faq.component';
import { FinalCtaComponent } from '@features/landing/sections/final-cta.component';

/** Landing page: orden narrativo problema → solución → prueba → acción. */
@Component({
  selector: 'app-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderComponent,
    HeroComponent,
    FlowComponent,
    SolutionComponent,
    HowItWorksComponent,
    DemoComponent,
    VideoPromoComponent,
    BenefitsComponent,
    UseCasesComponent,
    PricingComponent,
    SocialProofComponent,
    FaqComponent,
    FinalCtaComponent,
  ],
  templateUrl: './landing.component.html'
})
export class LandingComponent {}
