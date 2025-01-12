import { Component, OnInit } from '@angular/core';
import { VoteService } from '../vote.service';
import { Vote } from '../vote.model';

@Component({
  selector: 'app-vote-list',
  templateUrl: './vote-list.component.html',
})
export class VoteListComponent implements OnInit {
  votes: Vote[] = [];

  constructor(private voteService: VoteService) {}

  ngOnInit(): void {
    this.updateVoteList();
  }

  updateVoteList(): void {
    this.voteService.getVotes().subscribe(votes => this.votes = votes);
  }
}
