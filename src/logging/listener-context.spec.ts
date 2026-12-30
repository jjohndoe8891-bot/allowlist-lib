import { ConsoleLogListener, LoggerFactory } from './logging-emitter';

class RecordingListener extends ConsoleLogListener {
  messages: string[] = [];
  info(message: string) {
    this.messages.push(message);
  }
}

it.each([true, false])('keeps listener context (prebound: %s)', (bound) => {
  const listener = new RecordingListener();
  if (bound) listener.info = listener.info.bind(listener);
  new LoggerFactory(listener).create('test').info('first');
  expect(listener.messages).toEqual(['test: first']);
});
