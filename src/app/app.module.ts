import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ContactComponent } from './contact.component';
import { ExperienceComponent } from './experience.component';
import { HeroComponent } from './hero.component';
import { CountUpDirective, RevealDirective, ScrollProgressDirective } from './motion.directives';
import { PathComponent } from './path.component';
import { ProcessComponent } from './process.component';
import { ToolkitComponent } from './toolkit.component';
import { WhyComponent } from './why.component';
import { AvatarModule } from 'ngx-avatars';
import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [
    AppComponent,
    HeroComponent,
    ProcessComponent,
    ExperienceComponent,
    PathComponent,
    ToolkitComponent,
    WhyComponent,
    ContactComponent,
    CountUpDirective,
    RevealDirective,
    ScrollProgressDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AvatarModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
