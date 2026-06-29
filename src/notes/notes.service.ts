import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from '../entities/note.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note) private notesRepo: Repository<Note>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async findAll(userId: string) {
    return this.notesRepo.find({ where: { ownerId: userId } });
  }

  async findOne(userId: string, id: string) {
    return this.notesRepo.findOne({ where: { id, ownerId: userId } });
  }

  async create(userId: string, data: { title: string; content: string }) {
    const note = this.notesRepo.create({ ...data, ownerId: userId });
    return this.notesRepo.save(note);
  }

  async update(userId: string, id: string, data: Partial<Note>) {
    const note = await this.findOne(userId, id);
    if (!note) return null;
    Object.assign(note, data);
    return this.notesRepo.save(note);
  }

  async remove(userId: string, id: string) {
    const note = await this.findOne(userId, id);
    if (!note) return null;
    return this.notesRepo.remove(note);
  }
}
