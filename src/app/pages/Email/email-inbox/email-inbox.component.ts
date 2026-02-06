

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-email-inbox',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email-inbox.component.html',
  styleUrls: ['./email-inbox.component.scss']
})
export class EmailInboxComponent {
  showCompose = false;
  compose = { to: '', subject: '', body: '' };
  selectedTab: 'inbox' | 'sent' | 'drafts' | 'junk' = 'inbox';
  selectedEmail: any = null;

  inboxEmails = [
    { id: 1, sender: 'Apple', subject: 'Your payment is received', preview: 'Praesent id pulvinar orci. Donec ac metus non ligula faucibus venenatis. Suspendisse', time: '1 hour ago', body: '', unread: true },
    { id: 2, sender: 'Chance Graham', subject: 'Trip to South America', preview: 'Quisque luctus sapien sodales pulvinar porta. In pretium accumsan elit, vitae blandit', time: '5 hours ago', body: '', unread: true },
    { id: 3, sender: 'Paypal Inc', subject: 'Important information about your orde...', preview: 'Waltz, bad nymph, for quick jigs vex! Fox nymphs grab quick-jived waltz. Brick quiz', time: 'Aug 11', body: '', unread: true },
    { id: 4, sender: 'Fitbit', subject: 'Stylish accessories for your Charge 2', preview: 'How quickly daft jumping zebras vex. Two driven jocks help fax my big quiz. Quick, Baz,', time: 'Aug 09', body: '', unread: true },
    { id: 5, sender: 'Apple', subject: 'Your invoice from Apple.', preview: 'Flummoxed by job, kvetching W. zaps Iraq. Cozy sphinx waves quart jug of bad milk. A', time: 'Aug 09', body: '', unread: true }
  ];
  sentEmails = [
    { id: 101, sender: 'You', subject: 'Project Update', preview: 'Sent the latest project update to the team.', time: 'Yesterday', body: '', unread: false },
    { id: 102, sender: 'You', subject: 'Invoice for August', preview: 'Please find attached the invoice for August.', time: 'Aug 10', body: '', unread: false }
  ];
  draftsEmails = [
    { id: 201, sender: 'You', subject: 'Draft: Meeting Agenda', preview: 'Draft agenda for next week meeting.', time: 'Aug 12', body: '', unread: true }
  ];
  junkEmails = [
    { id: 301, sender: 'Spam Sender', subject: 'Congratulations! You won', preview: 'Click here to claim your prize.', time: 'Aug 01', body: '', unread: true }
  ];

  get emails() {
    switch (this.selectedTab) {
      case 'sent': return this.sentEmails;
      case 'drafts': return this.draftsEmails;
      case 'junk': return this.junkEmails;
      default: return this.inboxEmails;
    }
  }



  selectEmail(email: any) {
    if (this.selectedEmail && this.selectedEmail.id === email.id) {
      this.selectedEmail = null;
    } else {
      this.selectedEmail = email;
      email.unread = false;
    }
  }

  selectTab(tab: 'inbox' | 'sent' | 'drafts' | 'junk') {
    this.selectedTab = tab;
    this.selectedEmail = null;
  }

  sendEmail(event: Event) {
    event.preventDefault();
    // For demo: just close modal and reset form
    this.showCompose = false;
    this.compose = { to: '', subject: '', body: '' };
    // In real app, send email logic goes here
    alert('Email sent!');
  }

  toggleStar(email: any) {
    email.starred = !email.starred;
  }
}
