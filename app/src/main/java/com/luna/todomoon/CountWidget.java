package com.luna.todomoon;

/** "Countdown" widget: the next countdown date (drawn by TodoWidget). */
public class CountWidget extends TodoWidget {
    @Override
    String kind() { return "count"; }
}
